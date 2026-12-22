export type NycAreaPage = {
  path: string;
  name: string;
  title: string;
  headline: string;
  description: string;
  who: string;
  search: string;
  mustShow: string[];
  examples: string[];
  work: string[];
  faqs: { q: string; a: string }[];
  nearby: { href: string; label: string }[];
};

export const nycAreaPages: NycAreaPage[] = [
  {
    path: "/midtown-seo",
    name: "Midtown",
    title: "Midtown SEO for law, finance, and consulting firms",
    headline: "Midtown SEO for firms people compare before they call",
    description:
      "Midtown SEO from ShelfSEO in Jackson Heights. Practice pages, technical fixes, and a free checker for law, finance, and consulting firms in Midtown Manhattan.",
    who: "Midtown law firms, advisory firms, consultancies, and B2B offices whose buyers open several tabs before they book a call.",
    search:
      "A Midtown search is often a comparison. The person already knows the service and is choosing a firm. The page has to name the practice, the kind of client, and the next step. A homepage that only says “trusted advisors” does not answer that search.",
    mustShow: [
      "The practice or service in the words a buyer would type, such as commercial litigation or tax advisory.",
      "Who the firm works with, and what happens after the first call.",
      "A phone number and a form that work on a phone, above the long firm history.",
    ],
    examples: [
      "A Midtown firm with attorney bios that never link to the practice pages.",
      "A consulting site whose service pages repeat the same paragraph.",
      "A finance office that ranks for the firm name and not for the service.",
    ],
    work: [
      "Separate practice pages instead of one services page",
      "Titles and headings that match the Midtown service search",
      "Technical fixes that block indexing",
      "A free check of one public URL before paid work",
    ],
    faqs: [
      {
        q: "Does ShelfSEO have a Midtown office?",
        a: "No. ShelfSEO works from 37-68 74th St, Jackson Heights, NY 11372. We serve Midtown firms from that New York office.",
      },
      {
        q: "What should a Midtown firm fix first?",
        a: "Start with the practice pages buyers actually search, then the technical issues that keep those pages from being indexed. Use the free checker on one URL to see the current problems.",
      },
    ],
    nearby: [
      { href: "/manhattan-seo", label: "Manhattan SEO" },
      { href: "/financial-district-seo", label: "Financial District SEO" },
      { href: "/seo-for-nyc-law-firms", label: "SEO for NYC law firms" },
    ],
  },
  {
    path: "/upper-east-side-seo",
    name: "Upper East Side",
    title: "Upper East Side SEO for practices and local services",
    headline: "Upper East Side SEO for practices people call from a phone",
    description:
      "Upper East Side SEO from ShelfSEO. Neighborhood and specialty pages, mobile call paths, and a free checker for medical, dental, and private practices.",
    who: "Medical, dental, therapy, and private practices on the Upper East Side, plus local services whose clients search the neighborhood and the specialty together.",
    search:
      "Upper East Side searches often combine a neighborhood with a specialty, then move to a phone call. The page needs the specialty, the neighborhood the practice actually serves, hours or a booking path, and a number that is easy to tap.",
    mustShow: [
      "The specialty and the Upper East Side location on the page a patient lands on.",
      "A tap-to-call number and a booking or contact path that works on mobile.",
      "The same practice name, address, and phone used on Google Business Profile.",
    ],
    examples: [
      "A practice that ranks for its name but not for “Upper East Side” plus the specialty.",
      "A clinic site where the phone number is only in the footer on mobile.",
      "A page that lists every Manhattan neighborhood the practice does not serve.",
    ],
    work: [
      "Specialty pages that name the Upper East Side where that is true",
      "Mobile call and booking fixes",
      "Google Business Profile alignment",
      "A free check of the page patients actually open",
    ],
    faqs: [
      {
        q: "Is Upper East Side SEO different from Manhattan SEO?",
        a: "Yes. Manhattan SEO is the borough page. Upper East Side SEO is for searches that name this neighborhood and a specialty, then expect a call.",
      },
      {
        q: "Where is ShelfSEO located?",
        a: "The office is 37-68 74th St, Jackson Heights, NY 11372. Phone (917) 460-5550. We do not list a separate Upper East Side office.",
      },
    ],
    nearby: [
      { href: "/manhattan-seo", label: "Manhattan SEO" },
      { href: "/upper-west-side-seo", label: "Upper West Side SEO" },
      { href: "/seo-for-nyc-medical-practices", label: "SEO for NYC medical practices" },
    ],
  },
  {
    path: "/upper-west-side-seo",
    name: "Upper West Side",
    title: "Upper West Side SEO for practices and family services",
    headline: "Upper West Side SEO for neighborhood and specialty searches",
    description:
      "Upper West Side SEO from ShelfSEO. Service pages that match the neighborhood a client searches, plus a free checker for practices and family services.",
    who: "Upper West Side practices, schools-adjacent services, therapists, dentists, and local firms whose clients search the neighborhood before they search the brand.",
    search:
      "Upper West Side clients often start with the neighborhood because they want someone nearby. The page should say the service and that the business serves the Upper West Side. It should not claim every block in Manhattan.",
    mustShow: [
      "The service and the Upper West Side, only if the business actually serves it.",
      "Directions, transit, or a clear service area, written for a person.",
      "Reviews only if they are real. This page does not invent them.",
    ],
    examples: [
      "A practice whose only location line is “New York, NY.”",
      "A family service that ranks in another borough and not on the Upper West Side.",
      "A site with a neighborhood name in the title and no neighborhood detail in the page.",
    ],
    work: [
      "Service pages with a real Upper West Side service area",
      "Internal links from the Manhattan page to this neighborhood page",
      "Fix Sprints for titles, headings, and mobile contact",
      "A free check of one public URL",
    ],
    faqs: [
      {
        q: "Should every Upper West Side business have its own neighborhood page?",
        a: "Only if the page can say something true about that business and that neighborhood. A page that only swaps the neighborhood name is not useful.",
      },
      {
        q: "Can ShelfSEO help if the office is not on the Upper West Side?",
        a: "Yes. ShelfSEO’s office is in Jackson Heights. The client’s own address stays the client’s address. We do not replace it with ours.",
      },
    ],
    nearby: [
      { href: "/manhattan-seo", label: "Manhattan SEO" },
      { href: "/upper-east-side-seo", label: "Upper East Side SEO" },
      { href: "/west-village-seo", label: "West Village SEO" },
    ],
  },
  {
    path: "/tribeca-seo",
    name: "Tribeca",
    title: "Tribeca SEO for studios, hospitality, and professional firms",
    headline: "Tribeca SEO when the brand is known and the service is not",
    description:
      "Tribeca SEO from ShelfSEO. Service pages for studios, hospitality, design, and firms that already get brand searches and still miss service searches.",
    who: "Tribeca studios, galleries, hospitality businesses, design firms, and professional offices whose name is searched more often than the service.",
    search:
      "Tribeca searches split between the brand and the service. A person who already knows the studio types the name. A new client types the service and the neighborhood. Those need different pages.",
    mustShow: [
      "A homepage that confirms the brand, and service pages that can rank without the brand name.",
      "The Tribeca location or service area in plain text.",
      "Photos or project notes only when they are real work.",
    ],
    examples: [
      "A studio that appears for its name and not for the service in Tribeca.",
      "A restaurant or hospitality site with no page for the thing people book.",
      "A design firm whose portfolio has no service description.",
    ],
    work: [
      "Service pages separate from the brand homepage",
      "Local details that match the real Tribeca address",
      "Technical fixes on portfolio and booking pages",
      "A free check of one public URL",
    ],
    faqs: [
      {
        q: "Why separate Tribeca from the Manhattan page?",
        a: "Manhattan SEO covers the borough. Tribeca SEO is for businesses whose buyers search this neighborhood and a specific service.",
      },
      {
        q: "Does ShelfSEO invent portfolio results?",
        a: "No. Public proof stays limited to live work we can show. Rankings and reviews are not invented.",
      },
    ],
    nearby: [
      { href: "/manhattan-seo", label: "Manhattan SEO" },
      { href: "/soho-seo", label: "SoHo SEO" },
      { href: "/financial-district-seo", label: "Financial District SEO" },
    ],
  },
  {
    path: "/soho-seo",
    name: "SoHo",
    title: "SoHo SEO for retail, studios, and hospitality",
    headline: "SoHo SEO for searches that mix the neighborhood and the visit",
    description:
      "SoHo SEO from ShelfSEO. Pages for retail, studios, and hospitality businesses that need to be found for a SoHo visit, not only for the brand name.",
    who: "SoHo shops, showrooms, studios, restaurants, and hospitality businesses whose customers search the neighborhood before they visit.",
    search:
      "SoHo searches are often about a visit: a shop, a showroom, a table, a studio. The page needs what the business offers, that it is in SoHo, and how to visit, book, or call. A brand story alone does not cover that search.",
    mustShow: [
      "What a visitor can buy, book, or see, in plain language.",
      "SoHo location details that match the storefront or studio.",
      "Mobile pages that load the offer and the contact path quickly.",
    ],
    examples: [
      "A showroom that ranks for the brand and not for the product category in SoHo.",
      "A hospitality site where hours and the booking link are hard to find on a phone.",
      "A retail page copied from another neighborhood with only the name changed.",
    ],
    work: [
      "Offer pages for the visit people search",
      "Location and hours in text, not only in an image",
      "Mobile fixes on the pages that take the booking",
      "A free check of one public URL",
    ],
    faqs: [
      {
        q: "Is SoHo SEO the same as Tribeca SEO?",
        a: "No. Both are Manhattan neighborhoods, and the searches differ. SoHo searches more often lead to a visit or a booking. Tribeca searches more often split between a known studio and a service.",
      },
      {
        q: "Where do I start?",
        a: "Run the free SEO checker on the page a customer would open from search. One email gets one free report for one website.",
      },
    ],
    nearby: [
      { href: "/manhattan-seo", label: "Manhattan SEO" },
      { href: "/tribeca-seo", label: "Tribeca SEO" },
      { href: "/chelsea-seo", label: "Chelsea SEO" },
    ],
  },
  {
    path: "/financial-district-seo",
    name: "Financial District",
    title: "Financial District SEO for finance and B2B firms",
    headline: "Financial District SEO for commercial searches, not only Maps",
    description:
      "Financial District SEO from ShelfSEO. Service pages for finance and B2B firms whose buyers search the offer, then check that the firm is real.",
    who: "Financial District finance, accounting, legal, and B2B firms whose buyers search a service and then look for proof the firm exists.",
    search:
      "A Financial District search is often commercial. The buyer wants the offer explained, the firm identified, and a way to start a conversation. A Maps listing helps a walk-in. It does not replace the service page.",
    mustShow: [
      "The service, who it is for, and what the first conversation covers.",
      "The firm name and a real contact path.",
      "No invented rankings, assets, or client logos.",
    ],
    examples: [
      "A firm with one “services” page that never names the actual offer.",
      "A site that asks for a meeting before it says what the firm does.",
      "A Financial District office whose pages never mention the service a buyer searches.",
    ],
    work: [
      "Service pages written for the commercial search",
      "Clear firm identity and contact details",
      "Technical fixes on the pages sales already sends",
      "A free check of one public URL",
    ],
    faqs: [
      {
        q: "Do Financial District firms need local SEO?",
        a: "Some do, for office and Maps searches. Many of the valuable searches are commercial. The page has to answer the offer, not only the neighborhood.",
      },
      {
        q: "Where is ShelfSEO based?",
        a: "37-68 74th St, Jackson Heights, NY 11372. Phone (917) 460-5550. We serve Financial District firms from that office.",
      },
    ],
    nearby: [
      { href: "/manhattan-seo", label: "Manhattan SEO" },
      { href: "/midtown-seo", label: "Midtown SEO" },
      { href: "/tribeca-seo", label: "Tribeca SEO" },
    ],
  },
  {
    path: "/chelsea-seo",
    name: "Chelsea",
    title: "Chelsea SEO for galleries, studios, and local services",
    headline: "Chelsea SEO for galleries, studios, and neighborhood services",
    description:
      "Chelsea SEO from ShelfSEO. Pages for galleries, studios, clinics, and local services that need Chelsea searches to reach a real offer and a contact path.",
    who: "Chelsea galleries, studios, clinics, fitness businesses, and local services whose customers search the neighborhood and the offer.",
    search:
      "Chelsea searches often name the neighborhood because the customer plans to go there. The page should say what is offered and that the business is in Chelsea. Gallery and studio searches also need the work described, not only shown.",
    mustShow: [
      "The offer and Chelsea, in text a searcher can read.",
      "Visit, booking, or call details on mobile.",
      "Service pages that are not copies of the SoHo or Tribeca page.",
    ],
    examples: [
      "A gallery whose pages show images and never name the service.",
      "A Chelsea clinic with the neighborhood only in the page title.",
      "A studio site that uses the same paragraph as another neighborhood page.",
    ],
    work: [
      "Offer pages for Chelsea searches",
      "Unique neighborhood detail, not a swapped place name",
      "Mobile contact and booking fixes",
      "A free check of one public URL",
    ],
    faqs: [
      {
        q: "Why does Chelsea need its own page?",
        a: "Chelsea searches name this neighborhood and an offer, often a gallery, studio, clinic, or local service. The page has to answer that search.",
      },
      {
        q: "Does this page promise a ranking?",
        a: "No. It explains the work. Rankings are not guaranteed.",
      },
    ],
    nearby: [
      { href: "/manhattan-seo", label: "Manhattan SEO" },
      { href: "/soho-seo", label: "SoHo SEO" },
      { href: "/west-village-seo", label: "West Village SEO" },
    ],
  },
  {
    path: "/west-village-seo",
    name: "West Village",
    title: "West Village SEO for practices, shops, and local services",
    headline: "West Village SEO for nearby searches and a clear next step",
    description:
      "West Village SEO from ShelfSEO. Neighborhood service pages for practices, shops, and local businesses whose clients search the West Village before they call.",
    who: "West Village practices, shops, restaurants, and local services whose clients want a nearby business and search the neighborhood name.",
    search:
      "West Village searches are local and specific. The client wants the service and a place they can reach. The page should confirm the neighborhood, the service, and the call or visit. Broad “NYC” copy does not do that.",
    mustShow: [
      "West Village and the service, if both are true.",
      "A call, booking, or visit path on mobile.",
      "The business address, not ShelfSEO’s Jackson Heights address, as the client location.",
    ],
    examples: [
      "A practice that says it serves New York and never says West Village.",
      "A shop whose mobile page hides hours and the phone number.",
      "A page that lists West Village only to catch the search.",
    ],
    work: [
      "Neighborhood service pages with a real service area",
      "Mobile call and visit fixes",
      "Links from the Manhattan hub to this page",
      "A free check of one public URL",
    ],
    faqs: [
      {
        q: "Should the West Village page use ShelfSEO’s address?",
        a: "No. ShelfSEO’s office is in Jackson Heights. A client page should show the client’s own address.",
      },
      {
        q: "What is the first step?",
        a: "Check one public URL with the free SEO checker, then decide whether the neighborhood page or a technical fix comes first.",
      },
    ],
    nearby: [
      { href: "/manhattan-seo", label: "Manhattan SEO" },
      { href: "/chelsea-seo", label: "Chelsea SEO" },
      { href: "/upper-west-side-seo", label: "Upper West Side SEO" },
    ],
  },
  {
    path: "/brooklyn-heights-seo",
    name: "Brooklyn Heights",
    title: "Brooklyn Heights SEO for practices and professional services",
    headline: "Brooklyn Heights SEO for nearby professional searches",
    description:
      "Brooklyn Heights SEO from ShelfSEO. Neighborhood pages for practices and professional services, linked to Brooklyn SEO and separate from the Manhattan pages.",
    who: "Brooklyn Heights practices, professional offices, and local services whose clients search the neighborhood and expect a nearby firm.",
    search:
      "Brooklyn Heights is not Manhattan. Searches here often name Brooklyn Heights or nearby Brooklyn, plus a profession. The page should sit with Brooklyn SEO, and it should say what the business does in this neighborhood.",
    mustShow: [
      "Brooklyn Heights and the profession, if the business serves that area.",
      "The client’s own address and phone.",
      "A link path from Brooklyn SEO, not a copied Manhattan paragraph.",
    ],
    examples: [
      "A Brooklyn Heights practice whose pages only say Brooklyn.",
      "A professional office using Manhattan neighborhood copy.",
      "A site with no mobile call path for a nearby searcher.",
    ],
    work: [
      "A Brooklyn Heights page tied to the Brooklyn hub",
      "Profession pages with a real service area",
      "Mobile call fixes",
      "A free check of one public URL",
    ],
    faqs: [
      {
        q: "Is Brooklyn Heights part of the Manhattan pages?",
        a: "No. It is in Brooklyn. This page links to Brooklyn SEO. Manhattan neighborhood pages stay on the Manhattan side.",
      },
      {
        q: "Where is ShelfSEO?",
        a: "37-68 74th St, Jackson Heights, NY 11372. Phone (917) 460-5550. We serve Brooklyn Heights businesses from that office.",
      },
    ],
    nearby: [
      { href: "/brooklyn-seo", label: "Brooklyn SEO" },
      { href: "/manhattan-seo", label: "Manhattan SEO" },
      { href: "/financial-district-seo", label: "Financial District SEO" },
    ],
  },
];

export function getNycAreaPage(path: string) {
  return nycAreaPages.find((page) => page.path === path);
}
