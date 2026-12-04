import { siteConfig } from "@/site.config";

export const dynamic = "force-static";

/** Plain-text summary for AI search tools (llmstxt.org format). Built from site.config.ts. */
export function GET() {
  const base = siteConfig.url;
  const areas = siteConfig.counties.flatMap((c) => [
    `- [${c.name} County](${base}/nm/${c.slug}): Aggregate public-record totals for ${c.name} County.`,
    ...c.cities.map((city) => `- [${city.name}](${base}/nm/${c.slug}/${city.slug}): Aggregate public-record totals for ${city.name}.`),
  ]);
  const body = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.name} is a free, sourced property-history check for ${siteConfig.state.name} addresses, starting with reported deaths and other public records. Every record shows its sources. The pilot covers Bernalillo and Valencia counties, plus Rio Rancho in Sandoval County. Records come from public news and archives, may be incomplete or wrong, and are not a legal disclosure. The site is available in English and Spanish.`,
    "",
    "## Key pages",
    "",
    `- [Home](${base}/): Search a New Mexico address or ask a question to run the free check.`,
    `- [Areas we cover](${base}/nm): Counties and cities in the pilot, plus frequently asked questions.`,
    `- [Español](${base}/es): The same site in Spanish.`,
    "",
    "## Areas",
    "",
    ...areas,
    "",
    "## Contact",
    "",
    `- ${siteConfig.contactEmail}`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
