import { defineMcp } from "@lovable.dev/mcp-js";
import getContactInfo from "./tools/get-contact-info";
import listServices from "./tools/list-services";
import listBrands from "./tools/list-brands";
import buildBookingLink from "./tools/build-booking-link";

export default defineMcp({
  name: "digitec-mcp",
  title: "Digi-Tec Performance Center",
  version: "0.1.0",
  instructions:
    "Digi-Tec Performance Center is an independent vehicle workshop in Al Quoz Industrial Area 3, Dubai. Use list_services and list_brands to find selected published pages, and get_contact_info for workshop contact details. The catalog describes vehicle-specific enquiry topics and does not confirm compatibility, price, operations or appointments. Use build_booking_link for a WhatsApp draft that the customer opens, reviews and sends. Keep names, contact details, VINs, registration numbers and documents out of tool arguments.",
  tools: [getContactInfo, listServices, listBrands, buildBookingLink],
});
