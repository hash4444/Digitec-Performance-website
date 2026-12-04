import { defineTool } from "@lovable.dev/mcp-js";
import { publicWorkshopIdentity } from "../../public-workshop-identity";

const SITE = publicWorkshopIdentity.website;

const brands = [
  { name: "Mercedes-Benz", slug: "mercedes-benz-service-dubai" },
  { name: "Maybach", slug: "maybach-service-dubai" },
  { name: "Porsche", slug: "porsche-service-dubai" },
  { name: "Audi", slug: "audi-service-dubai" },
  { name: "BMW", slug: "bmw-service-dubai" },
  { name: "Lamborghini", slug: "lamborghini-service-dubai" },
  { name: "Bentley", slug: "bentley-service-dubai" },
  { name: "McLaren", slug: "mclaren-service-dubai" },
  { name: "Ferrari", slug: "ferrari-service-dubai" },
  { name: "Bugatti", slug: "bugatti-service-dubai" },
  { name: "Land Rover", slug: "land-rover-service-dubai" },
  { name: "Rolls-Royce", slug: "rolls-royce-service-dubai" },
  { name: "Aston Martin", slug: "aston-martin-service-dubai" },
];

export default defineTool({
  name: "list_brands",
  title: "List published brand pages",
  description: "List selected Digi-Tec Performance Center brand pages for Dubai. Use the brand directory for the full published website list. Confirm scope for the exact model and operation with the workshop.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const items = brands.map((b) => ({ ...b, url: `${SITE}/brands/${b.slug}` }));
    return {
      content: [{ type: "text", text: JSON.stringify(items, null, 2) }],
      structuredContent: {
        count: items.length,
        note: `Selected published pages. See ${SITE}/brands for the complete website directory. Confirm the exact model, year and requested work with the workshop. Rare-platform enquiries may be limited to preliminary assessment.`,
        brands: items,
      },
    };
  },
});
