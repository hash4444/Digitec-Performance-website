import { evaluateRelationship } from "../seo-registry/policy";
import { publicWorkshopIdentity } from "../public-workshop-identity";
import { enquiryVehicles } from "./enquiry-vehicles";

type Topic = {
  id: string;
  label: string;
  patterns: RegExp;
  operation: "maintain" | "diagnose" | "inspect";
  combustion?: boolean;
  conventionalGearbox?: boolean;
};

const topics: readonly Topic[] = [
  { id: "fuel-system-repair-dubai", label: "Fuel-system assessment", patterns: /\b(fuel system|fuel pump|injectors?|fuel leak)\b|نظام الوقود|مضخة الوقود|البخاخ/u, operation: "diagnose", combustion: true },
  { id: "oil-change-dubai", label: "Engine oil service enquiry", patterns: /\b(oil change|engine oil|oil and filter)\b|زيت المحرك|تغيير الزيت|تبديل الزيت/u, operation: "maintain", combustion: true },
  { id: "exhaust-repair-dubai", label: "Exhaust assessment", patterns: /\b(exhaust|muffler|catalytic converter)\b|العادم|الشكمان/u, operation: "inspect", combustion: true },
  { id: "transmission-repair-dubai", label: "Gearbox assessment", patterns: /\b(transmission|gearbox|pdk|dsg|torque converter|gear shift)\b|ناقل الحركة|فتيس|القير|الجير/u, operation: "diagnose", conventionalGearbox: true },
  { id: "suspension-repair-dubai", label: "Suspension assessment", patterns: /\b(suspension|airmatic|air spring|damper)\b|التعليق|مساعدات/u, operation: "inspect" },
  { id: "brake-repair-dubai", label: "Brake assessment", patterns: /\b(brake|brakes|parking brake|handbrake)\b|فرامل|مكابح/u, operation: "inspect" },
  { id: "steering-repair-dubai", label: "Steering assessment", patterns: /\b(steering|steering rack)\b|التوجيه|الدركسون/u, operation: "inspect" },
  { id: "car-ac-repair-dubai", label: "Air-conditioning assessment", patterns: /\b(ac|air conditioning|a c)\b|تكييف|المكيف/u, operation: "inspect" },
  { id: "battery-replacement-dubai", label: "Low-voltage battery assessment", patterns: /\b(battery|12v|12 volt)\b|بطارية/u, operation: "inspect" },
  { id: "head-unit-repair-dubai", label: "Infotainment assessment", patterns: /\b(head unit|infotainment|cue|comand|screen|mmi|idrive|pcm)\b|وحدة الرأس|الشاشة/u, operation: "diagnose" },
  { id: "auto-electrical-repair-dubai", label: "Electrical assessment", patterns: /\b(electrical|wiring)\b|كهرباء|اسلاك/u, operation: "diagnose" },
  { id: "tire-repair-dubai", label: "Tyre assessment", patterns: /\b(tyres?|tires?|puncture)\b|اطارات|الاطارات/u, operation: "inspect" },
  { id: "car-body-repair-dubai", label: "Bodywork assessment", patterns: /\b(bodywork|body repair|paint repair|dent)\b|سمكرة|اصلاح الهيكل/u, operation: "inspect" },
  { id: "paint-protection-dubai", label: "Paint-protection enquiry", patterns: /\b(ppf|paint protection|ceramic coating)\b|حماية الطلاء|سيراميك/u, operation: "inspect" },
  { id: "mechanical-repair-dubai", label: "Mechanical assessment", patterns: /\b(mechanical|oil leak|coolant leak)\b|ميكانيك|تسريب الزيت/u, operation: "inspect" },
  { id: "car-diagnostics-dubai", label: "Vehicle diagnostics enquiry", patterns: /\b(diagnos(?:is|tic|tics|e)|check engine|warning light)\b|تشخيص|فحص/u, operation: "diagnose" },
  { id: "car-service-dubai", label: "Scheduled maintenance enquiry", patterns: /\b(maintenance|scheduled service|regular service|car service)\b|صيانة دورية/u, operation: "maintain" },
];

const ownerReview = /\b(high voltage|hv|traction battery|ev battery|drive battery|battery pack|charging|charge port|onboard charger|inverter|electric drive|programming|coding|rebuild|remanufactur\w*|dpf delete|immobilizer)\b|جهد عال|بطارية الجر|منفذ الشحن|برمجة/u;
const electricMarker = /\b(ev|bev|electric)\b|كهربائي/u;
const hybridMarker = /\b(hybrid|phev|reev|erev|range extender)\b|هجين|تمديد المدى/u;
const defaultMessage = "Hi Digi-Tec, I'd like to enquire about vehicle service availability.";
const normalize = (text: string) => text.normalize("NFKD").toLowerCase()
  .replace(/\p{Mark}/gu, "")
  .replace(/[^\p{Letter}\p{Number}]+/gu, " ")
  .trim();

const makeAliases = enquiryVehicles
  .flatMap(brand => brand.aliases.map(alias => ({ brand, alias: normalize(alias) })))
  .sort((a, b) => b.alias.length - a.alias.length);

function knownVehicle(value: string) {
  const text = normalize(value);
  const year = text.match(/^(?:19|20)\d{2}(?= )|(?<= )(?:19|20)\d{2}$/)?.[0];
  const makeAndModel = year ? text.replace(new RegExp(`^${year} | ${year}$`), "") : text;
  const match = makeAliases.find(({ alias }) => makeAndModel === alias || makeAndModel.startsWith(`${alias} `));
  if (!match) return null;

  const { alias, brand } = match;
  const modelInput = makeAndModel.slice(alias.length).trim();
  const model = brand.models.find(entry => entry.aliases.some(candidate => normalize(candidate) === modelInput));
  const explicitElectric = electricMarker.test(text) && !hybridMarker.test(text);
  const powertrain = model?.powertrain ?? brand.powertrain ?? (explicitElectric ? "battery-electric" : undefined);
  return { brand: brand.id, powertrain, modelMatched: modelInput === "" || model !== undefined,
    label: [brand.name, model?.name, model ? year : undefined].filter(Boolean).join(" ") };
}

export function enquiryDraft(vehicle: string, service: string) {
  const known = knownVehicle(vehicle);
  const request = normalize(service);
  const topic = topics.find(entry => entry.patterns.test(request));
  let message = defaultMessage;

  if (known && topic && !ownerReview.test(request)) {
    const powertrain = known.powertrain;
    const fitment = evaluateRelationship({
      id: `${known.brand}:${topic.id}`,
      brandId: known.brand,
      brandSupported: true,
      validReferences: true,
      operation: topic.operation,
      powertrain,
      requiresCombustion: topic.combustion,
      ...(topic.conventionalGearbox && (powertrain === "battery-electric" || powertrain === "range-extender")
        ? { requiredTransmission: "torque-converter", fittedTransmission: "electric-drive" }
        : {}),
    });
    const unspecifiedFitment = !known.modelMatched && (topic.combustion || topic.conventionalGearbox);
    if (!unspecifiedFitment && fitment.publication !== "blocked") {
      message = [
        "Hi Digi-Tec, I'd like to enquire about vehicle service availability.",
        `Vehicle: ${known.label}`,
        `Enquiry: ${topic.label}`,
        "Please confirm the applicable scope and appointment availability.",
      ].join("\n");
    }
  }

  return { whatsapp_url: `${publicWorkshopIdentity.whatsapp}?text=${encodeURIComponent(message)}`, message };
}
