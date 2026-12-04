import { defineTool } from "@lovable.dev/mcp-js";
import { publicWorkshopIdentity } from "../../public-workshop-identity";

export default defineTool({
  name: "get_contact_info",
  title: "Get contact info",
  description:
    "Return Digi-Tec Performance Center public contact details: phone, WhatsApp, email, address, and website.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const workshop = publicWorkshopIdentity;
    const info = {
      business: workshop.name,
      established: workshop.establishedYear,
      phone: workshop.phone,
      whatsapp: workshop.phone,
      whatsapp_link: workshop.whatsapp,
      website: workshop.website,
      email: workshop.email,
      address: workshop.address,
      service_area: workshop.city,
      specialization:
        "Independent workshop for vehicle inspection, maintenance, mechanical and electrical repair, body work, and vehicle-specific performance-project consultation. Confirm coverage for the exact vehicle and requested work.",
    };
    return {
      content: [{ type: "text", text: JSON.stringify(info, null, 2) }],
      structuredContent: info,
    };
  },
});
