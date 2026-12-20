import { randomUUID } from "node:crypto";
import { sql } from "@/lib/db";
import { normalizeEmail } from "@/lib/auth/customer";
import { hashPassword, verifyPassword } from "@/lib/auth/password";

export type CustomerAccount = {
  id: string;
  email: string;
  password_hash: string | null;
  google_sub: string | null;
  name: string | null;
};

export async function findAccountByEmail(email: string) {
  const rows = await sql<CustomerAccount>(
    `select id, email, password_hash, google_sub, name
     from customer_accounts
     where email = $1
     limit 1`,
    [normalizeEmail(email)],
  );
  return rows[0] ?? null;
}

export async function findAccountByGoogleSub(sub: string) {
  const rows = await sql<CustomerAccount>(
    `select id, email, password_hash, google_sub, name
     from customer_accounts
     where google_sub = $1
     limit 1`,
    [sub],
  );
  return rows[0] ?? null;
}

export async function createPasswordAccount(input: {
  email: string;
  password: string;
  name?: string;
}) {
  const email = normalizeEmail(input.email);
  const existing = await findAccountByEmail(email);
  if (existing) {
    return {
      ok: false as const,
      error: "An account with this email already exists. Sign in instead.",
    };
  }

  const id = `acct_${randomUUID().replace(/-/g, "").slice(0, 16)}`;
  const passwordHash = await hashPassword(input.password);
  await sql(
    `insert into customer_accounts (id, email, password_hash, name)
     values ($1, $2, $3, $4)`,
    [id, email, passwordHash, input.name?.trim() || null],
  );
  return {
    ok: true as const,
    account: {
      id,
      email,
      password_hash: passwordHash,
      google_sub: null,
      name: input.name?.trim() || null,
    },
  };
}

export async function authenticatePassword(email: string, password: string) {
  const account = await findAccountByEmail(email);
  if (!account?.password_hash) {
    return { ok: false as const, error: "Incorrect email or password." };
  }
  const valid = await verifyPassword(password, account.password_hash);
  if (!valid) {
    return { ok: false as const, error: "Incorrect email or password." };
  }
  return { ok: true as const, account };
}

export async function upsertGoogleAccount(input: {
  email: string;
  googleSub: string;
  name?: string;
}) {
  const email = normalizeEmail(input.email);
  const bySub = await findAccountByGoogleSub(input.googleSub);
  if (bySub) {
    if (bySub.email !== email) {
      await sql(
        `update customer_accounts
         set email = $1,
             name = coalesce(nullif($2, ''), name),
             updated_at = now()
         where id = $3`,
        [email, input.name?.trim() || "", bySub.id],
      );
    } else if (input.name?.trim()) {
      await sql(
        `update customer_accounts
         set name = coalesce(nullif($1, ''), name),
             updated_at = now()
         where id = $2`,
        [input.name.trim(), bySub.id],
      );
    }
    return { email, created: false };
  }

  const byEmail = await findAccountByEmail(email);
  if (byEmail) {
    await sql(
      `update customer_accounts
       set google_sub = $1,
           name = coalesce(nullif($2, ''), name),
           updated_at = now()
       where id = $3`,
      [input.googleSub, input.name?.trim() || "", byEmail.id],
    );
    return { email, created: false };
  }

  const id = `acct_${randomUUID().replace(/-/g, "").slice(0, 16)}`;
  await sql(
    `insert into customer_accounts (id, email, google_sub, name)
     values ($1, $2, $3, $4)`,
    [id, email, input.googleSub, input.name?.trim() || null],
  );
  return { email, created: true };
}

export async function ensureEmailAccount(email: string) {
  const normalized = normalizeEmail(email);
  const existing = await findAccountByEmail(normalized);
  if (existing) return { email: normalized, created: false };
  const id = `acct_${randomUUID().replace(/-/g, "").slice(0, 16)}`;
  await sql(
    `insert into customer_accounts (id, email)
     values ($1, $2)`,
    [id, normalized],
  );
  return { email: normalized, created: true };
}
