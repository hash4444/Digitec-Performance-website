import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { enquiryDraft } from "../enquiry-draft";

export default defineTool({
  name: "build_booking_link",
  title: "Prepare a WhatsApp enquiry draft",
  description:
    "Return a link the customer can open to review a WhatsApp enquiry draft. This tool sends no message and makes no appointment. Use only the make, model, optional model year and service topic. Ask the customer to share private details directly with the workshop if needed.",
  inputSchema: {
    vehicle: z.string().min(1).describe("Vehicle make and model, optionally with the model year, e.g. Mercedes C63 AMG 2020."),
    service: z.string().min(1).describe("General enquiry topic, e.g. Oil change or AIRMATIC suspension fault."),
    notes: z.string().optional().describe("Legacy field. Additional details can be entered by the customer in WhatsApp after opening the draft."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ vehicle, service }) => {
    const draft = enquiryDraft(vehicle, service);
    return {
      content: [{ type: "text", text: draft.whatsapp_url }],
      structuredContent: draft,
    };
  },
});
