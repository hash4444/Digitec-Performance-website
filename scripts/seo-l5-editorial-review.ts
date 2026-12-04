// Offline provenance for the authored route guidance.
export const reviews = [
  {
    "id": "range-rover:suspension-repair",
    "scope": "L460 documentation supports electronic air-suspension fitment; pressure tests, calibration and parts remain subject to equipment and scope.",
    "modelIds": [
      "range-rover:range-rover"
    ],
    "componentIds": [
      "air-spring",
      "air-suspension-compressor",
      "suspension-valve-block",
      "ride-height-sensor"
    ],
    "systemIds": [
      "range-rover-air-suspension"
    ],
    "symptomIds": [
      "low-ride-height",
      "uneven-ride-height",
      "suspension-warning"
    ],
    "evidence": [
      "https://media.landrover.com/news/2021/10/new-range-rover-world-premiere-breathtaking-modernity-peerless-refinement-and-0",
      "src/data/r1ServiceContent.ts",
      "docs/seo/L2/07-manufacturer-system-register.csv"
    ],
  },
  {
    "id": "defender:suspension-repair",
    "scope": "Electronic air suspension is documented for the Defender 130 launch; the VIN identifies relevant equipment on other body styles.",
    "modelIds": [
      "defender:defender-90",
      "defender:defender-110",
      "defender:defender-130"
    ],
    "componentIds": [
      "air-spring",
      "ride-height-sensor",
      "shock-absorber"
    ],
    "systemIds": [
      "defender-air-suspension"
    ],
    "symptomIds": [
      "uneven-ride-height",
      "suspension-knocking",
      "suspension-warning"
    ],
    "evidence": [
      "https://media.jlr.com/corporate/en-gb/news/2022/05/introducing-new-land-rover-defender-130",
      "src/data/r1ServiceContent.ts",
      "docs/seo/L2/07-manufacturer-system-register.csv"
    ],
  },
  {
    "id": "land-rover:suspension-repair",
    "scope": "Discovery fitment is conditional and distinct from Discovery Sport; no guaranteed calibration or repair operation is added.",
    "modelIds": [
      "land-rover:discovery"
    ],
    "componentIds": [
      "air-spring",
      "suspension-valve-block",
      "air-suspension-compressor",
      "ride-height-sensor"
    ],
    "systemIds": [
      "land-rover-discovery-air-suspension"
    ],
    "symptomIds": [
      "low-ride-height",
      "suspension-warning",
      "car-bouncing"
    ],
    "evidence": [
      "https://www.landrover.com/discovery/discovery/models-and-specifications.html",
      "docs/seo/L2/07-manufacturer-system-register.csv",
      "src/data/brand-optimization/hubs/land-rover.ts"
    ],
  },
  {
    "id": "bmw:suspension-repair",
    "scope": "BMW has documented optional two-axle air suspension; separate ride-height changes from damping symptoms before proposing any repair.",
    "modelIds": [
      "bmw:x5"
    ],
    "componentIds": [
      "air-spring",
      "air-suspension-compressor",
      "ride-height-sensor",
      "shock-absorber"
    ],
    "systemIds": [],
    "symptomIds": [
      "low-ride-height",
      "suspension-warning",
      "car-bouncing"
    ],
    "evidence": [
      "https://www.press.bmwgroup.com/global/article/detail/T0408159EN/the-new-bmw-x5-and-the-new-bmw-x6?language=en",
      "src/data/bmwModelPages.ts"
    ],
  },
  {
    "id": "bmw:steering-repair",
    "scope": "Integral Active Steering is vehicle-dependent; no actuator programming or calibration availability is represented.",
    "modelIds": [
      "bmw:x5",
      "bmw:x6"
    ],
    "componentIds": [
      "rear-steering-actuator",
      "steering-rack",
      "tyre"
    ],
    "systemIds": [],
    "symptomIds": [
      "steering-vibration",
      "car-pulling",
      "heavy-steering"
    ],
    "evidence": [
      "https://www.press.bmwgroup.com/global/article/detail/T0408159EN/the-new-bmw-x5-and-the-new-bmw-x6?language=en",
      "src/data/bmwModelPages.ts"
    ],
  },
  {
    "id": "bmw:brake-repair",
    "scope": "The manufacturer documents an electric parking brake and M Sport brake equipment in the cited X5/X6 specifications; fitted hardware and access remain conditional.",
    "modelIds": [
      "bmw:x5",
      "bmw:x6"
    ],
    "componentIds": [
      "brake-disc",
      "brake-pad",
      "epb-actuator"
    ],
    "systemIds": [],
    "symptomIds": [
      "parking-brake-malfunction",
      "handbrake-not-working",
      "brake-vibration"
    ],
    "evidence": [
      "https://www.press.bmwgroup.com/usa/article/detail/T0408460EN_US/the-2024-bmw-x5-and-x6",
      "docs/seo/L2/06-master-component-register.csv"
    ],
  },
  {
    "id": "porsche:suspension-repair",
    "scope": "PASM reference and Taycan specification distinguish damper control from height control; no new high-voltage or active-chassis operation is claimed.",
    "modelIds": [
      "porsche:911",
      "porsche:taycan"
    ],
    "componentIds": [
      "shock-absorber",
      "air-spring",
      "ride-height-sensor"
    ],
    "systemIds": [
      "porsche-pasm",
      "porsche-air-suspension"
    ],
    "symptomIds": [
      "rough-ride",
      "low-ride-height",
      "suspension-warning"
    ],
    "evidence": [
      "https://www.porsche.com/stories/innovation/what-is-pasm/",
      "https://newsroom.porsche.com/pdf/d81c2ae0-c213-43cb-9bd3-33d853499214?print=#page=7",
      "src/data/porscheP2Content.ts"
    ],
  },
  {
    "id": "porsche:brake-repair",
    "scope": "Porsche material types are kept separate; PCCB replacement and measurement capability is not inferred.",
    "modelIds": [
      "porsche:911",
      "porsche:taycan"
    ],
    "componentIds": [
      "brake-disc",
      "brake-pad"
    ],
    "systemIds": [
      "porsche-pccb"
    ],
    "symptomIds": [
      "brake-vibration",
      "brake-squeaking",
      "abs-warning"
    ],
    "evidence": [
      "src/data/porscheP2Content.ts",
      "docs/seo/L2/07-manufacturer-system-register.csv",
      "https://www.porsche.com/stories/innovation/porsche-ceramic-composite-brakes-pccb-explained/"
    ],
  },
  {
    "id": "porsche:steering-repair",
    "scope": "Rear-axle steering is restricted to fitted Porsche variants; no programming or component replacement scope is widened.",
    "modelIds": [
      "porsche:911"
    ],
    "componentIds": [
      "rear-steering-actuator",
      "wheel",
      "tyre"
    ],
    "systemIds": [
      "porsche-rear-axle-steering"
    ],
    "symptomIds": [
      "steering-vibration",
      "car-pulling"
    ],
    "evidence": [
      "src/data/porscheP2Content.ts",
      "docs/seo/L2/07-manufacturer-system-register.csv"
    ],
  },
  {
    "id": "audi:suspension-repair",
    "scope": "The cited Q7 generation documentation distinguishes steel spring, air and sports air configurations; no repair or coding claim is inferred.",
    "modelIds": [
      "audi:q7"
    ],
    "componentIds": [
      "air-spring",
      "ride-height-sensor",
      "shock-absorber"
    ],
    "systemIds": [],
    "symptomIds": [
      "low-ride-height",
      "rough-ride",
      "suspension-warning"
    ],
    "evidence": [
      "https://www.audi-mediacenter.com/en/spacious-powerful-highly-comfortable-audi-q7-in-new-top-form-12059/download#page=11",
      "src/data/audiModelPages.ts"
    ],
  },
  {
    "id": "audi:steering-repair",
    "scope": "All-wheel steering is optional in relevant Q7 configurations; no guaranteed adaptive steering programming or calibration.",
    "modelIds": [
      "audi:q7"
    ],
    "componentIds": [
      "steering-rack",
      "rear-steering-actuator",
      "wheel"
    ],
    "systemIds": [],
    "symptomIds": [
      "heavy-steering",
      "steering-vibration",
      "car-pulling"
    ],
    "evidence": [
      "https://www.audi-mediacenter.com/en/spacious-powerful-highly-comfortable-audi-q7-in-new-top-form-12059/download#page=11",
      "src/data/audiModelPages.ts"
    ],
  },
  {
    "id": "range-rover:steering-repair",
    "scope": "The L460 source documents all-wheel steering; the workflow remains diagnostic and subject to the specific chassis.",
    "modelIds": [
      "range-rover:range-rover"
    ],
    "componentIds": [
      "rear-steering-actuator",
      "steering-rack",
      "wheel"
    ],
    "systemIds": [],
    "symptomIds": [
      "car-pulling",
      "steering-vibration",
      "heavy-steering"
    ],
    "evidence": [
      "https://media.landrover.com/news/2021/10/new-range-rover-world-premiere-breathtaking-modernity-peerless-refinement-and-0",
      "src/data/r1HubContent.ts"
    ],
  },
  {
    "id": "range-rover:brake-repair",
    "scope": "Brake package is derived from model and build specification; parking fault inspection does not authorize actuator coding or replacement.",
    "modelIds": [
      "range-rover:range-rover",
      "range-rover:range-rover-sport"
    ],
    "componentIds": [
      "brake-pad",
      "brake-disc",
      "epb-actuator"
    ],
    "systemIds": [],
    "symptomIds": [
      "brake-vibration",
      "brake-squeaking",
      "parking-brake-malfunction"
    ],
    "evidence": [
      "src/data/r1ServiceContent.ts",
      "src/data/r1HubContent.ts",
      "docs/seo/L2/06-master-component-register.csv"
    ],
  },
  {
    "id": "defender:brake-repair",
    "scope": "Existing Defender pages document brake scoping by configuration and use; ABS and parking brake diagnosis depend on the fitted system.",
    "modelIds": [
      "defender:defender-90",
      "defender:defender-110",
      "defender:defender-130"
    ],
    "componentIds": [
      "brake-disc",
      "brake-pad",
      "wheel-speed-sensor"
    ],
    "systemIds": [],
    "symptomIds": [
      "brake-grinding",
      "brake-vibration",
      "abs-warning",
      "handbrake-not-working"
    ],
    "evidence": [
      "src/data/r1ServiceContent.ts",
      "src/data/r1HubContent.ts",
      "docs/seo/L2/08-master-symptom-register.csv"
    ],
  },
  {
    "id": "land-rover:brake-repair",
    "scope": "Restrict the Discovery example to intake and inspection; confirm parking brake mechanism and rear brake operations by fitted vehicle.",
    "modelIds": [
      "land-rover:discovery"
    ],
    "componentIds": [
      "epb-actuator",
      "parking-brake-cable",
      "brake-disc"
    ],
    "systemIds": [],
    "symptomIds": [
      "handbrake-not-working",
      "parking-brake-malfunction",
      "brake-vibration"
    ],
    "evidence": [
      "https://www.landrover.com/discovery/discovery/models-and-specifications.html",
      "src/data/brandServices.ts",
      "docs/seo/L2/06-master-component-register.csv"
    ],
  },
  {
    "id": "ferrari:brake-repair",
    "scope": "Manufacturer technical data document 296 GTB braking and energy recovery; inspection scope depends on exact brake material and operation.",
    "modelIds": [
      "ferrari:296-gtb",
      "ferrari:488-gtb"
    ],
    "componentIds": [
      "brake-pad",
      "brake-disc",
      "brake-caliper"
    ],
    "systemIds": [],
    "symptomIds": [
      "brake-vibration",
      "brake-squeaking",
      "abs-warning"
    ],
    "evidence": [
      "https://www.ferrari.com/content/dam/ferrari-fcom/old/pdf/CS_296_GTB_final_gbr.pdf#page=15",
      "src/data/brandServices.ts",
      "docs/seo/L4/09-workshop-capability-review.csv"
    ],
  },
  {
    "id": "aston-martin:brake-repair",
    "scope": "DBX707 carbon-ceramic hardware is manufacturer-documented; workshop procedure, parts and capability require confirmation.",
    "modelIds": [
      "aston-martin:dbx707"
    ],
    "componentIds": [
      "brake-disc",
      "brake-pad",
      "brake-caliper",
      "epb-actuator"
    ],
    "systemIds": [],
    "symptomIds": [
      "brake-vibration",
      "brake-squeaking",
      "parking-brake-malfunction"
    ],
    "evidence": [
      "https://www.astonmartin.com/en/models/dbx707",
      "https://www.astonmartin.com/en/campaigns/dbx-middle-east-march-2023",
      "docs/seo/L4/09-workshop-capability-review.csv"
    ],
  },
  {
    "id": "tesla:brake-repair",
    "scope": "Published non-high-voltage brake scope only; traction-battery and regenerative-brake control work require a separate qualified path.",
    "modelIds": [
      "tesla:model-s"
    ],
    "componentIds": [
      "brake-pad",
      "brake-disc",
      "epb-actuator"
    ],
    "systemIds": [],
    "symptomIds": [
      "brake-vibration",
      "parking-brake-malfunction",
      "abs-warning"
    ],
    "evidence": [
      "https://www.tesla.com/ownersmanual/models/en_us/GUID-3DFFB071-C0F6-474D-8A45-17BE1A006365.html",
      "src/data/electrifiedServiceCopy.ts",
      "docs/seo/L4/09-workshop-capability-review.csv"
    ],
  },
  {
    "id": "volvo:brake-repair",
    "scope": "EX30 handbook describes regenerative, friction and parking functions separately; no battery, calibration or Volvo software claim.",
    "modelIds": [
      "volvo:ex30"
    ],
    "componentIds": [
      "brake-pad",
      "brake-disc"
    ],
    "systemIds": [],
    "symptomIds": [
      "brake-vibration",
      "brake-squeaking",
      "parking-brake-malfunction"
    ],
    "evidence": [
      "https://www.volvocars.com/static/support-content/pdfs/uk_en-GB_ex30_2024_UM_1643faa69dac06b25e098bdbbe6c3237.pdf#page=196",
      "docs/seo/L4/09-workshop-capability-review.csv"
    ],
  },
  {
    "id": "corvette:brake-repair",
    "scope": "Chevrolet's 2024 E-Ray and C8 Stingray sources describe different hardware; no assumption about hybrids, pads or repair authorization.",
    "modelIds": [
      "corvette:c8-stingray",
      "corvette:e-ray"
    ],
    "componentIds": [
      "brake-disc",
      "brake-pad",
      "brake-caliper"
    ],
    "systemIds": [],
    "symptomIds": [
      "brake-vibration",
      "brake-squeaking",
      "abs-warning"
    ],
    "evidence": [
      "https://news.chevrolet.com/newsroom.detail.html/Pages/news/us/en/2023/jan/0117-eray.html",
      "https://media.chevrolet.com/content/dam/Media/documents/INTL/chevrolet/tech-data/corvette-stingray/Chevrolet-Corvette-Stingray-TechSpecs_EN.pdf#page=3"
    ],
  },
  {
    "id": "cadillac:suspension-repair",
    "scope": "OEM documents Magnetic Ride Control and separately available Air Ride packages; exact OE access, calibration, repair and programme scope are unconfirmed.",
    "modelIds": [
      "cadillac:escalade"
    ],
    "componentIds": [
      "shock-absorber",
      "air-spring",
      "ride-height-sensor"
    ],
    "systemIds": [
      "cadillac-magnetic-ride-control"
    ],
    "symptomIds": [
      "rough-ride",
      "low-ride-height",
      "suspension-warning"
    ],
    "evidence": [
      "https://news.cadillac.com/newsroom.detail.html/Pages/news/us/en/2024/jul/0717-25escalade.html",
      "https://brochures.cadillac.com/2025/escalade/technology/",
      "docs/seo/L2/07-manufacturer-system-register.csv"
    ],
  },
  {
    "id": "bugatti:brake-repair",
    "scope": "Chiron CSiC disc and caliper fitment supports preliminary documentation review only; specialized brake handling and provider are pending.",
    "modelIds": [
      "bugatti:chiron"
    ],
    "componentIds": [
      "brake-disc",
      "brake-caliper"
    ],
    "systemIds": [],
    "symptomIds": [
      "brake-vibration",
      "brake-grinding"
    ],
    "evidence": [
      "https://newsroom.bugatti.com/en/press-releases/geneva-international-motor-show-2016",
      "docs/seo/L4/09-workshop-capability-review.csv"
    ],
  },
  {
    "id": "koenigsegg:brake-repair",
    "scope": "Koenigsegg's Jesko Absolut brake data support triage only; parts, procedures and compatible workshop or referral access require confirmation.",
    "modelIds": [
      "koenigsegg:jesko"
    ],
    "componentIds": [
      "brake-disc",
      "brake-caliper"
    ],
    "systemIds": [],
    "symptomIds": [
      "brake-vibration",
      "brake-squeaking",
      "soft-brake-pedal"
    ],
    "evidence": [
      "https://www.koenigsegg.com/technical-specifications-jesko-absolut",
      "docs/seo/L4/09-workshop-capability-review.csv"
    ],
  },
  {
    "id": "pagani:brake-repair",
    "scope": "Pagani's Utopia Brembo carbon-ceramic configuration supports preliminary paperwork only; model-specific carbon-ceramic work is not approved.",
    "modelIds": [
      "pagani:utopia"
    ],
    "componentIds": [
      "brake-pad",
      "brake-disc",
      "brake-caliper"
    ],
    "systemIds": [],
    "symptomIds": [
      "brake-vibration",
      "brake-squeaking"
    ],
    "evidence": [
      "https://www.pagani.com/pagani-utopia/",
      "docs/seo/L4/09-workshop-capability-review.csv"
    ],
  },
  {
    "id": "volkswagen:brake-repair",
    "scope": "Volkswagen documents a distinct Golf R Estate generation brake package; inspect the actual market vehicle instead of assuming all Golf R parts match.",
    "modelIds": [
      "volkswagen:golf-r",
      "volkswagen:golf-gti"
    ],
    "componentIds": [
      "brake-disc",
      "brake-pad"
    ],
    "systemIds": [],
    "symptomIds": [
      "brake-vibration",
      "brake-squeaking"
    ],
    "evidence": [
      "https://www.volkswagen-newsroom.com/en/the-new-golf-r-estate-media-drive-7510/the-brakes-7514",
      "src/data/brandServices.ts"
    ],
  },
  {
    "id": "bentley:suspension-repair",
    "scope": "Bentayga references distinguish air-leveling from 48V active roll; vehicle-specific tooling, controlled tests and module work are pending.",
    "modelIds": [
      "bentley:bentayga"
    ],
    "componentIds": [
      "active-roll-actuator",
      "air-spring",
      "ride-height-sensor"
    ],
    "systemIds": [
      "bentley-dynamic-ride",
      "bentley-adaptive-air-suspension"
    ],
    "symptomIds": [
      "low-ride-height",
      "rough-ride",
      "suspension-warning"
    ],
    "evidence": [
      "https://www.bentleymedia.com/attachment/58a1cc5b-134c-4e9e-8e59-121bdcad4824#page=2",
      "docs/seo/L2/07-manufacturer-system-register.csv"
    ],
  },
  {
    "id": "rolls-royce:suspension-repair",
    "scope": "Ghost Series II Planar design supports fitted-system diagnosis only; no active-system repair or programming capability is asserted.",
    "modelIds": [
      "rolls-royce:ghost"
    ],
    "componentIds": [
      "shock-absorber",
      "control-arm",
      "air-spring"
    ],
    "systemIds": [
      "rolls-royce-planar-suspension"
    ],
    "symptomIds": [
      "suspension-knocking",
      "low-ride-height",
      "rough-ride"
    ],
    "evidence": [
      "https://newsroom.rolls-roycemotorcars.com/ghost-series-ii-the-most-advanced-driver-focused-v12-rolls-royce-ever-created/",
      "docs/seo/L2/07-manufacturer-system-register.csv"
    ],
  },
  {
    "id": "lamborghini:suspension-repair",
    "scope": "Distinguish original adaptive-air Urus and pre-SE steel-spring Performante; no assumption about SE variants or active-system repairs.",
    "modelIds": [
      "lamborghini:urus",
      "lamborghini:urus-performante"
    ],
    "componentIds": [
      "air-spring",
      "shock-absorber",
      "ride-height-sensor"
    ],
    "systemIds": [
      "lamborghini-air-suspension"
    ],
    "symptomIds": [
      "rough-ride",
      "uneven-ride-height",
      "suspension-warning"
    ],
    "evidence": [
      "https://www.lamborghini.com/en-en/history/urus",
      "https://www.lamborghini.com/original/DAM/lamborghini/facelift_2019/model_detail/gateway_urus/performante/2024/brochure/07_22/URUS%20PERFORMANTE_DIGITAL_BROCHURE_WCAG_EN_2024.pdf#page=27"
    ],
  },
  {
    "id": "aston-martin:suspension-repair",
    "scope": "DBX's triple-chamber fitment informs checks of selected DBX and DBX707 applications; active roll access and component repair require approval.",
    "modelIds": [
      "aston-martin:dbx",
      "aston-martin:dbx707"
    ],
    "componentIds": [
      "air-spring",
      "shock-absorber",
      "active-roll-actuator"
    ],
    "systemIds": [
      "aston-martin-dbx-triple-chamber"
    ],
    "symptomIds": [
      "low-ride-height",
      "rough-ride",
      "suspension-warning"
    ],
    "evidence": [
      "https://media.astonmartin.com/aston-martin-dbx707-technically-advanced-interior-to-match-class-leading-performance/?lang=eng",
      "docs/seo/L2/07-manufacturer-system-register.csv"
    ],
  },
  {
    "id": "tesla:suspension-repair",
    "scope": "Model S air suspension is documented on scoped variants; low-voltage and workshop access are verified independently of high-voltage work.",
    "modelIds": [
      "tesla:model-s"
    ],
    "componentIds": [
      "air-spring",
      "ride-height-sensor",
      "shock-absorber"
    ],
    "systemIds": [
      "tesla-air-suspension"
    ],
    "symptomIds": [
      "low-ride-height",
      "uneven-ride-height",
      "suspension-warning"
    ],
    "evidence": [
      "https://www.tesla.com/ownersmanual/models/en_us/GUID-F1B6801A-8946-41AD-8CF9-7A963CDA38E4.html",
      "docs/seo/L2/07-manufacturer-system-register.csv",
      "src/data/electrifiedServiceCopy.ts"
    ],
  },
  {
    "id": "bentley:steering-repair",
    "scope": "The cited Bentley all-wheel steering fitment is specific to the vehicle configuration; service access and calibration remain conditional.",
    "modelIds": [
      "bentley:continental-gt"
    ],
    "componentIds": [
      "steering-rack",
      "rear-steering-actuator",
      "tyre"
    ],
    "systemIds": [],
    "symptomIds": [
      "steering-vibration",
      "car-pulling",
      "heavy-steering"
    ],
    "evidence": [
      "https://www.bentleymedia.com/attachment/e88c9295-edd5-4b01-88b0-826159b85be5#page=1",
      "docs/seo/L4/09-workshop-capability-review.csv"
    ],
  },
  {
    "id": "mclaren:suspension-repair",
    "scope": "720S Proactive Chassis Control II is a model fitment reference; proprietary hydraulic procedure and component work require a separate decision.",
    "modelIds": [
      "mclaren:720s"
    ],
    "componentIds": [
      "shock-absorber",
      "ride-height-sensor",
      "front-lift-actuator"
    ],
    "systemIds": [
      "mclaren-proactive-chassis-control"
    ],
    "symptomIds": [
      "low-ride-height",
      "rough-ride",
      "suspension-warning"
    ],
    "evidence": [
      "docs/seo/L2/07-manufacturer-system-register.csv",
      "src/data/mclarenHubContent.ts",
      "docs/seo/L4/09-workshop-capability-review.csv"
    ],
  },
  {
    "id": "jaguar:suspension-repair",
    "scope": "The existing Jaguar registry describes F-TYPE adaptive damping; vehicle-specific inspection scope is kept separate from programming.",
    "modelIds": [
      "jaguar:f-type"
    ],
    "componentIds": [
      "shock-absorber",
      "suspension-bush"
    ],
    "systemIds": [
      "jaguar-adaptive-dynamics"
    ],
    "symptomIds": [
      "rough-ride",
      "suspension-warning",
      "suspension-knocking"
    ],
    "evidence": [
      "docs/seo/L2/07-manufacturer-system-register.csv",
      "src/data/brand-optimization/hubs/jaguar.ts"
    ],
  },
  {
    id: 'bmw:transmission-repair',
    modelIds: ['bmw:x5'],
    componentIds: ['transfer-case', 'transmission-control-unit', 'transmission-valve-body', 'torque-converter'],
    systemIds: ['bmw-xdrive', 'bmw-zf-8hp'],
    symptomIds: ['driveline-binding', 'gearbox-jerking', 'delayed-shifts', 'transmission-slipping'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'src/data/bmwModelPages.ts', 'src/data/repairServiceContent.ts'],
    scope: 'Available checks depend on the gearbox, driveline, tyres and workshop tooling; no rebuild or coding expansion.',
  },
  {
    id: 'porsche:transmission-repair',
    modelIds: ['porsche:911-carrera', 'porsche:macan', 'porsche:taycan'],
    componentIds: ['transmission-control-unit', 'transmission-mechatronics', 'clutch-pack', 'transfer-case'],
    systemIds: ['porsche-pdk', 'porsche-ptm'],
    symptomIds: ['transmission-warning', 'gear-not-engaging', 'driveline-binding'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'src/data/porscheP2Content.ts', 'src/data/porscheProblemGuides.ts'],
    scope: 'Existing Porsche ownership stays with its diagnostic, system and model guides; Taycan traction work and PDK internal work require separate confirmation.',
  },
  {
    id: 'audi:transmission-repair',
    modelIds: ['audi:q3'],
    componentIds: ['clutch-pack', 'transmission-mechatronics', 'torque-converter'],
    systemIds: ['audi-s-tronic', 'audi-tiptronic', 'audi-quattro'],
    symptomIds: ['delayed-shifts', 'driveline-binding', 'gearbox-jerking'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'docs/seo/L4/06-brand-component-system-coverage.csv'],
    scope: 'Transmission and drivetrain fitments are checked separately; compatible diagnosis, adaptation and repair are distinct decisions.',
  },
  {
    id: 'land-rover:transmission-repair',
    modelIds: ['land-rover:discovery'],
    componentIds: ['transfer-case', 'differential'],
    systemIds: ['land-rover-terrain-response', 'jlr-transfer-case'],
    symptomIds: ['driveline-binding', 'delayed-shifts', 'dashboard-warning'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'src/data/r1HubContent.ts', 'docs/seo/L4/05-brand-model-coverage.csv'],
    scope: 'Discovery and Discovery Sport fitment, drivetrain and supported operations are confirmed independently at intake.',
  },
  {
    id: 'range-rover:transmission-repair',
    modelIds: ['range-rover:range-rover', 'range-rover:range-rover-sport', 'range-rover:range-rover-velar', 'range-rover:range-rover-evoque'],
    componentIds: ['transfer-case', 'tyre'],
    systemIds: ['jlr-transfer-case'],
    symptomIds: ['driveline-binding', 'gearbox-jerking', 'uneven-tyre-wear'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'src/data/r1HubContent.ts', 'docs/seo/L4/05-brand-model-coverage.csv'],
    scope: 'No gearbox or transfer-case fitment is inferred for every Range Rover family model; hybrid electric-drive work needs separate capability confirmation.',
  },
  {
    id: 'defender:transmission-repair',
    modelIds: ['defender:defender-90', 'defender:defender-110', 'defender:defender-130'],
    componentIds: ['transfer-case'],
    systemIds: ['land-rover-terrain-response', 'jlr-transfer-case'],
    symptomIds: ['delayed-shifts', 'transmission-warning', 'driveline-binding'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'src/data/r1HubContent.ts'],
    scope: 'Tow, terrain and gearbox clues support intake and diagnosis; gearbox adaptation or internal repair are not inferred.',
  },
  {
    id: 'volkswagen:transmission-repair',
    modelIds: ['volkswagen:polo', 'volkswagen:golf'],
    componentIds: ['clutch-pack', 'transmission-mechatronics'],
    systemIds: ['volkswagen-dsg', 'volkswagen-dsg-mechatronics'],
    symptomIds: ['gearbox-jerking', 'gear-not-engaging', 'transmission-warning'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'docs/seo/L4/06-brand-component-system-coverage.csv'],
    scope: 'Existing noindex stays in force; the guidance documents fitting and symptoms without offering mechatronic repairs, programming or a rebuild.',
  },
  {
    id: 'lamborghini:transmission-repair',
    modelIds: ['lamborghini:huracan', 'lamborghini:aventador'],
    componentIds: ['clutch-pack', 'transmission-mechatronics'],
    systemIds: ['lamborghini-ldf', 'lamborghini-isr'],
    symptomIds: ['delayed-shifts', 'gearbox-jerking', 'transmission-warning'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'src/data/repairServiceContent.ts'],
    scope: 'Manufacturer fitment distinguishes the LDF and ISR; internal parts, proprietary tools and adaptations require confirmation.',
  },
  {
    id: 'ferrari:transmission-repair',
    modelIds: ['ferrari:purosangue'],
    componentIds: ['clutch-pack', 'transmission-control-unit'],
    systemIds: ['ferrari-f1-dct', 'ferrari-legacy-f1-automated-manual'],
    symptomIds: ['gear-not-engaging', 'transmission-warning'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'docs/seo/L4/06-brand-component-system-coverage.csv'],
    scope: 'Procedures from one Ferrari F1 gearbox are not applied automatically to another and program access or internal work is subject to confirmation.',
  },
  {
    id: 'corvette:transmission-repair',
    modelIds: ['corvette:c8-stingray', 'corvette:c6', 'corvette:c7-stingray', 'corvette:e-ray'],
    componentIds: ['clutch-pack', 'transmission-mechatronics'],
    systemIds: ['corvette-c8-dual-clutch'],
    symptomIds: ['gearbox-jerking', 'delayed-shifts', 'transmission-warning'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'src/data/brand-optimization/hubs/corvette.ts'],
    scope: 'The existing noindex owner distinguishes fitted generation and E-Ray support without expanding gearbox repair or high-voltage capability.',
  },
  {
    id: 'jetour:transmission-repair',
    modelIds: ['jetour:t2', 'jetour:t2-i-dm'],
    componentIds: ['clutch-pack', 'transmission-mechatronics', 'electric-drive-unit'],
    systemIds: ['jetour-t2-dct', 'jetour-t2-i-dm'],
    symptomIds: ['gearbox-jerking', 'delayed-shifts'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'https://www.jetouruae.com/static/pdfs/jetour-t2-2025my-04.11.2024.pdf#page=12', 'https://www.jetouruae.com/static/pdfs/jetour-t2idm-2026.pdf#page=2'],
    scope: 'Only the documented petrol specification supports the DCT example; existing noindex and electric-drive capability limits stay in effect.',
  },
  {
    id: 'subaru:transmission-repair',
    modelIds: ['subaru:outback', 'subaru:brz'],
    componentIds: ['tyre', 'transmission-control-unit'],
    systemIds: ['subaru-lineartronic', 'subaru-symmetrical-awd'],
    symptomIds: ['driveline-binding', 'gearbox-jerking', 'transmission-warning'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'src/data/brand-optimization/hubs/subaru.ts'],
    scope: 'This existing noindex guidance keeps BRZ out of AWD guidance and does not claim specialized software or CVT internal repairs.',
  },
  {
    id: 'byd:transmission-repair',
    modelIds: ['byd:atto-3', 'byd:seal-u-dm-i'],
    componentIds: ['electric-drive-unit', 'battery-management-module'],
    systemIds: ['byd-super-dm-i'],
    symptomIds: ['dashboard-warning', 'loss-of-power'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'src/data/electrifiedServiceCopy.ts', 'src/data/brand-optimization/hubs/byd.ts'],
    scope: 'This existing noindex enquiry route describes conditional low-risk intake and referral rather than conventional gearbox or traction work.',
  },
  {
    id: 'maserati:transmission-repair',
    modelIds: ['maserati:ghibli', 'maserati:levante', 'maserati:grecale'],
    componentIds: ['transmission-control-unit'],
    symptomIds: ['delayed-shifts', 'transmission-slipping'],
    evidence: ['docs/seo/L4/05-brand-model-coverage.csv', 'src/data/brandServices.ts'],
    scope: 'The cited examples identify intake variants only; no particular gearbox is assigned across model lines.',
  },
  {
    id: 'aston-martin:transmission-repair',
    modelIds: ['aston-martin:dbx', 'aston-martin:dbx707', 'aston-martin:db11', 'aston-martin:vantage'],
    symptomIds: ['delayed-shifts', 'gearbox-overheating', 'transmission-warning'],
    evidence: ['docs/seo/L4/05-brand-model-coverage.csv', 'src/data/brandServices.ts'],
    scope: 'Existing Aston Martin gearbox expertise remains bounded by identified hardware and confirmed procedure and access.',
  },
  {
    id: 'bentley:transmission-repair',
    modelIds: ['bentley:continental-gt', 'bentley:flying-spur', 'bentley:bentayga'],
    symptomIds: ['delayed-shifts', 'gearbox-jerking'],
    evidence: ['docs/seo/L4/05-brand-model-coverage.csv', 'src/data/brandServices.ts'],
    scope: 'Model grouping supports intake and does not establish shared gearbox hardware or approved internal and hybrid work.',
  },
  {
    id: 'bmw:mechanical-repair',
    modelIds: ['bmw:3-series'],
    componentIds: ['ignition-coil', 'camshaft-timing-adjuster', 'valve-lift-actuator'],
    systemIds: ['bmw-vanos', 'bmw-valvetronic'],
    symptomIds: ['rough-idle', 'engine-misfire', 'oil-leak', 'coolant-leak', 'check-engine-light'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'src/data/bmwModelPages.ts', 'https://www.press.bmwgroup.com/usa/article/detail/T0442407EN_US/the-new-2025-bmw-3-series'],
    scope: 'The US reference illustrates system differences only; local fitment, checks and the confirmed repair operation require review.',
  },
  {
    id: 'porsche:mechanical-repair',
    modelIds: ['porsche:cayenne', 'porsche:taycan'],
    componentIds: ['water-pump', 'thermostat', 'cooling-fan'],
    symptomIds: ['coolant-leak', 'engine-overheating'],
    evidence: ['src/data/porscheP2Content.ts', 'src/data/porscheProblemGuides.ts', 'docs/seo/L4/05-brand-model-coverage.csv'],
    scope: 'Generic engine-cooling tests and hybrid or battery-electric thermal circuits are assessed separately before accepting work.',
  },
  {
    id: 'land-rover:mechanical-repair',
    modelIds: ['land-rover:discovery'],
    componentIds: ['cooling-fan', 'thermostat', 'water-pump'],
    symptomIds: ['engine-overheating', 'coolant-leak'],
    evidence: ['src/data/r1HubContent.ts', 'src/data/brand-optimization/hubs/land-rover.ts', 'docs/seo/L2/06-master-component-register.csv'],
    scope: 'Cooling components are possible diagnostic paths; the physical inspection and fitted Discovery engine determine repair scope.',
  },
  {
    id: 'mclaren:mechanical-repair',
    modelIds: ['mclaren:720s', 'mclaren:570s', 'mclaren:artura'],
    componentIds: ['cooling-fan', 'radiator', 'electric-drive-unit'],
    symptomIds: ['engine-overheating', 'coolant-leak', 'dashboard-warning'],
    evidence: ['src/data/brand-optimization/hubs/mclaren.ts', 'src/data/mclarenHubContent.ts', 'docs/seo/L2/06-master-component-register.csv'],
    scope: 'Access, tooling, thermal-circuit authorization, repairs and referral are confirmed individually; Artura high-voltage work is not assumed.',
  },
  {
    id: 'maserati:mechanical-repair',
    modelIds: ['maserati:grecale'],
    componentIds: ['turbocharger', 'fuel-injector', 'ignition-coil'],
    systemIds: ['maserati-nettuno'],
    symptomIds: ['engine-misfire', 'loss-of-power', 'rough-idle'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'https://www.maserati.com/global/en/models/grecale/grecale-trofeo', 'src/data/brand-optimization/hubs/maserati.ts'],
    scope: 'The fitment example applies to the cited Trofeo configuration only; workshop approval is needed for specialist mechanical or electric-drive operations.',
  },
  {
    id: 'range-rover:mechanical-repair',
    modelIds: ['range-rover:range-rover', 'range-rover:range-rover-sport'],
    componentIds: ['water-pump', 'engine-oil-seal'],
    symptomIds: ['oil-leak', 'coolant-leak', 'engine-overheating'],
    evidence: ['src/data/r1HubContent.ts', 'docs/seo/L4/05-brand-model-coverage.csv', 'docs/seo/L2/06-master-component-register.csv'],
    scope: 'The page discusses admissible first-stage checks; circuit, engine fitment and hybrid-work capabilities remain vehicle-specific.',
  },
  {
    id: 'tesla:mechanical-repair',
    modelIds: ['tesla:model-3', 'tesla:model-y'],
    componentIds: ['tyre', 'electric-drive-unit'],
    systemIds: ['tesla-electric-drive'],
    symptomIds: ['dashboard-warning', 'uneven-tyre-wear'],
    evidence: ['src/data/electrifiedServiceCopy.ts', 'src/data/brand-optimization/hubs/tesla.ts', 'docs/seo/L2/07-manufacturer-system-register.csv'],
    scope: 'Existing noindex chassis assessment remains distinct from combustion service or repair of electric drive and high-voltage equipment.',
  },
  {
    id: 'rox:mechanical-repair',
    modelIds: ['rox:rox-01'],
    componentIds: ['electric-drive-unit', 'battery-management-module'],
    systemIds: ['rox-01-range-extender'],
    symptomIds: ['dashboard-warning', 'loss-of-power'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'https://www.roxmotor.com/en/rox01/configuration/', 'src/data/brand-optimization/hubs/rox.ts'],
    scope: 'The existing noindex owner retains its bounded enquiry role and keeps range-extender and high-voltage operation approvals separate.',
  },
  {
    id: 'audi:exhaust-repair',
    modelIds: ['audi:a4', 'audi:q7'],
    componentIds: ['exhaust-flex-pipe', 'exhaust-valve', 'muffler', 'diesel-particulate-filter'],
    symptomIds: ['exhaust-rattling', 'exhaust-warning', 'exhaust-leak'],
    evidence: ['docs/seo/L2/06-master-component-register.csv', 'src/data/service-optimization/mechanical-maintenance.ts', 'src/data/brandServices.ts'],
    scope: 'Exhaust repair applies to compatible combustion hardware only; no emissions modification or aftertreatment replacement is presumed.',
  },
  {
    id: 'bmw:exhaust-repair',
    modelIds: ['bmw:3-series', 'bmw:x5'],
    componentIds: ['exhaust-valve', 'exhaust-flex-pipe', 'catalytic-converter'],
    symptomIds: ['exhaust-rattling', 'loud-exhaust', 'exhaust-leak'],
    evidence: ['docs/seo/L2/06-master-component-register.csv', 'src/data/bmwModelPages.ts', 'src/data/service-optimization/mechanical-maintenance.ts'],
    scope: 'The provider reviews the source before approving vehicle-specific exhaust operations; BEVs, sound tuning and emissions modification are outside this content.',
  },
  {
    id: 'porsche:exhaust-repair',
    modelIds: ['porsche:911-carrera', 'porsche:cayenne', 'porsche:taycan'],
    componentIds: ['exhaust-valve', 'exhaust-flex-pipe'],
    symptomIds: ['exhaust-rattling', 'exhaust-leak', 'exhaust-warning'],
    evidence: ['src/data/porscheP2Content.ts', 'docs/seo/L2/06-master-component-register.csv', 'src/data/service-optimization/mechanical-maintenance.ts'],
    scope: 'This owner takes only compatible exhaust-diagnosis enquiries, with performance upgrades and exhaust work kept separate.',
  },
  {
    id: 'ferrari:exhaust-repair',
    modelIds: ['ferrari:488', 'ferrari:roma', 'ferrari:296'],
    componentIds: ['exhaust-valve', 'exhaust-flex-pipe'],
    symptomIds: ['exhaust-rattling', 'loud-exhaust', 'exhaust-warning'],
    evidence: ['src/data/brand-optimization/hubs/ferrari.ts', 'docs/seo/L2/06-master-component-register.csv', 'src/data/service-optimization/mechanical-maintenance.ts'],
    scope: 'The published content confines the operation to confirmed exhaust inspection or appropriate repair of fitted components, with no emissions or tuning claim.',
  },
  {
    id: 'volkswagen:exhaust-repair',
    componentIds: ['diesel-particulate-filter', 'exhaust-flex-pipe'],
    systemIds: ['volkswagen-tsi', 'volkswagen-tdi'],
    symptomIds: ['exhaust-warning', 'exhaust-rattling', 'exhaust-leak'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'src/data/service-optimization/mechanical-maintenance.ts', 'src/data/brand-optimization/hubs/volkswagen.ts'],
    scope: 'This existing noindex owner distinguishes engine fitment without offering emissions-system alterations or new aftertreatment operations.',
  },
  {
    id: 'bmw:fuel-system-repair',
    modelIds: ['bmw:3-series', 'bmw:x5'],
    componentIds: ['fuel-pump', 'fuel-pressure-sensor', 'fuel-injector'],
    symptomIds: ['fuel-pressure-warning', 'hard-starting', 'engine-hesitation', 'fuel-smell'],
    evidence: ['src/data/bmwModelPages.ts', 'docs/seo/L2/06-master-component-register.csv', 'src/data/service-optimization/mechanical-maintenance.ts'],
    scope: 'Vehicle-specific fuel checks are compatible only with combustion hardware; pressure testing and component replacement depend on confirmed diagnostic scope.',
  },
  {
    id: 'range-rover:fuel-system-repair',
    modelIds: ['range-rover:range-rover', 'range-rover:range-rover-sport'],
    componentIds: ['fuel-line', 'fuel-pressure-sensor'],
    symptomIds: ['fuel-smell', 'hard-starting', 'fuel-pressure-warning'],
    evidence: ['src/data/r1HubContent.ts', 'docs/seo/L2/06-master-component-register.csv', 'src/data/service-optimization/mechanical-maintenance.ts'],
    scope: 'Only applicable combustion lines and pressure circuits are discussed; neither electric-drive faults nor component replacement are inferred.',
  },
  {
    id: 'maserati:fuel-system-repair',
    modelIds: ['maserati:grecale'],
    componentIds: ['fuel-injector', 'fuel-pump'],
    systemIds: ['maserati-nettuno'],
    symptomIds: ['fuel-pressure-warning', 'hard-starting', 'fuel-smell'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'https://www.maserati.com/global/en/models/grecale/grecale-trofeo', 'docs/seo/L2/06-master-component-register.csv'],
    scope: 'The Trofeo reference substantiates its engine example only, with fuel-specific tests and repairs subject to confirmed scope.',
  },
  {
    id: 'cadillac:electrical-repair',
    modelIds: ['cadillac:srx', 'cadillac:xts'],
    componentIds: ['touchscreen-digitizer', 'infotainment-display', 'head-unit', 'audio-amplifier', 'wiring-harness'],
    systemIds: ['cadillac-cue'],
    symptomIds: ['touchscreen-not-responding', 'screen-black', 'screen-restarting', 'no-audio', 'battery-drain'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'src/data/electronicsServices.ts', 'https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/2013/2k13xts6184138711926783642.pdf', 'https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2016/Cadillac/SRX/2016%20Cadillac%20SRX%20Personalization%20Guide.pdf#page=8'],
    scope: 'Existing noindex electrical assessment for both locales with fitment-dependent diagnosis, one-way English routing to the dedicated CUE replacement owner and same-language Arabic electrical guidance.',
  },
  {
    id: 'audi:electrical-repair',
    modelIds: ['audi:q3'],
    componentIds: ['infotainment-display', 'head-unit', 'network-gateway'],
    systemIds: ['audi-mmi'],
    symptomIds: ['screen-black', 'screen-restarting', 'bluetooth-not-connecting', 'no-audio', 'reverse-camera-not-working'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'https://www.audi.com/en/audi-technology-lexicon-7180/user-operation-displays-and-infotainment-16948', 'https://uploads.audi-mediacenter.com/system/production/uploaded_files/13407/file/d571917677f391cf42780acd7e8a4e00103b3b4f/en_Press_Information_Audi_Q3.pdf?1543399570=&disposition=attachment#page=6'],
    scope: 'Audi MMI receiver, screen, supply and network assessment is fitment dependent and software or part operations require confirmation.',
  },
  {
    id: 'bmw:electrical-repair',
    modelIds: ['bmw:x5', 'bmw:x6'],
    componentIds: ['infotainment-display', 'head-unit', 'wiring-harness'],
    systemIds: ['bmw-idrive'],
    symptomIds: ['screen-black', 'screen-restarting', 'no-audio', 'battery-drain'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'src/data/bmwModelPages.ts', 'https://www.press.bmwgroup.com/global/article/detail/T0408159EN?language=en'],
    scope: 'Existing BMW electrical owner receives iDrive observations and verified 2023 model context; programming and parts operations remain subject to confirmation.',
  },
  {
    id: 'bmw:engine-diagnostics',
    modelIds: ['bmw:3-series'],
    componentIds: ['camshaft-timing-adjuster', 'valve-lift-actuator', 'engine-control-unit'],
    systemIds: ['bmw-vanos', 'bmw-valvetronic'],
    symptomIds: ['rough-idle', 'engine-misfire', 'loss-of-power', 'dashboard-warning'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'src/data/bmwModelPages.ts', 'https://www.press.bmwgroup.com/usa/article/detail/T0442407EN_US/the-new-2025-bmw-3-series'],
    scope: 'A US-market fitment example supports diagnostic differentiation on a fitted combustion engine; UAE and imported specifications require independent identification.',
  },
  {
    id: 'porsche:electrical-repair',
    modelIds: ['porsche:911', 'porsche:cayenne', 'porsche:panamera', 'porsche:taycan'],
    componentIds: ['infotainment-display', 'head-unit', 'wiring-harness'],
    systemIds: ['porsche-pcm'],
    symptomIds: ['screen-black', 'screen-freezing', 'screen-restarting', 'no-audio', 'bluetooth-not-connecting'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'https://newsroom.porsche.com/en/2025/products/porsche-communication-management-change-of-the-model-year-38985.html'],
    scope: 'PCM identification and conditional diagnostic assessment only; hardware pairing and programming need vehicle-specific confirmation.',
  },
  {
    id: 'porsche:engine-diagnostics',
    modelIds: ['porsche:911', 'porsche:cayenne', 'porsche:taycan'],
    componentIds: ['low-voltage-battery'],
    symptomIds: ['dashboard-warning', 'rough-idle', 'battery-warning'],
    evidence: ['docs/seo/L4/15-l5-brand-service-symptom-implementation-plan.md', 'src/data/porscheHubContent.ts', 'src/lib/seo-registry/inventory.ts'],
    scope: 'Conditional model and warning triage supports the existing strong diagnostics owner and protects separate Porsche symptom guides and high-voltage limits.',
  },
  {
    id: 'land-rover:electrical-repair',
    modelIds: ['land-rover:discovery'],
    componentIds: ['infotainment-display', 'network-gateway', 'low-voltage-battery'],
    systemIds: ['land-rover-incontrol', 'jlr-pivi-pro'],
    symptomIds: ['screen-black', 'no-audio', 'module-communication-error'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'https://www.landrover.com/ownership/infotainment-systems/infotainment/index.html'],
    scope: 'Discovery electrical fault assessment follows the fitted system version, with explicit scope confirmation for parts and software.',
  },
  {
    id: 'range-rover:electrical-repair',
    modelIds: ['range-rover:range-rover', 'range-rover:range-rover-sport'],
    componentIds: ['low-voltage-battery', 'infotainment-display', 'wiring-harness'],
    systemIds: ['land-rover-incontrol', 'jlr-pivi-pro'],
    symptomIds: ['screen-black', 'battery-drain', 'dashboard-warning'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'src/data/r1HubContent.ts', 'https://www.landrover.com/ownership/infotainment-systems/infotainment/index.html'],
    scope: 'Supplemental guidance for wake-up and low-voltage complaints preserves the existing Range Rover family electrical owner.',
  },
  {
    id: 'defender:electrical-repair',
    modelIds: ['defender:defender-90', 'defender:defender-110'],
    componentIds: ['reverse-camera', 'infotainment-display', 'wiring-harness'],
    systemIds: ['jlr-pivi-pro'],
    symptomIds: ['reverse-camera-not-working', 'screen-black', 'screen-restarting'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'src/data/r1HubContent.ts', 'https://www.landrover.com/ownership/infotainment-systems/infotainment/index.html'],
    scope: 'Existing Defender electrical owner adds camera and accessory diagnostic observations on equipped vehicles with no expansion of retrofit or calibration scope.',
  },
  {
    id: 'byd:electrical-repair',
    componentIds: ['infotainment-display', 'head-unit', 'reverse-camera', 'low-voltage-battery'],
    systemIds: ['byd-dilink'],
    symptomIds: ['screen-black', 'screen-restarting', 'reverse-camera-not-working'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'src/data/brand-optimization/hubs/byd.ts', 'https://www.byd.com/eu/support/dlink'],
    scope: 'DiLink checks apply only to a verified fitted system on the existing noindex electrical pair; software access and high-voltage operations require separate confirmation.',
  },
  {
    id: 'byd:engine-diagnostics',
    modelIds: ['byd:atto-3', 'byd:seal-u-dm-i'],
    componentIds: ['electric-drive-unit', 'low-voltage-battery'],
    systemIds: ['byd-super-dm-i'],
    symptomIds: ['dashboard-warning', 'rough-idle', 'battery-warning'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'src/data/brand-optimization/hubs/byd.ts', 'https://www.byd.com/en-ae/index.html', 'https://www.byd.com/uk/hybrid-cars/seal-u-dm-i'],
    scope: 'Neutral vehicle diagnostics metadata supports the existing route and separates confirmed intake from unresolved combustion, access, drive-unit and high-voltage operation scope.',
  },
  {
    id: 'tesla:electrical-repair',
    modelIds: ['tesla:model-3', 'tesla:model-s'],
    componentIds: ['infotainment-display', 'touchscreen-digitizer', 'low-voltage-battery'],
    systemIds: ['tesla-touchscreen', 'tesla-low-voltage'],
    symptomIds: ['screen-black', 'touchscreen-not-responding', 'battery-warning', 'dashboard-warning'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'https://www.tesla.com/ownersmanual/model3/en_ae/GUID-518C51C1-E9AC-4A68-AE12-07F4FF8C881E.html', 'https://www.tesla.com/ownersmanual/models/en_eu/GUID-B2B9E17B-E1D5-4C48-9306-AC62A375038D.html'],
    scope: 'Narrow low-voltage and display guidance for the existing noindex pair removes broad title wording and separates traction, software and charging requests.',
  },
  {
    id: 'volkswagen:engine-diagnostics',
    modelIds: ['volkswagen:golf'],
    componentIds: ['fuel-injector', 'turbocharger', 'diesel-particulate-filter'],
    systemIds: ['volkswagen-tsi', 'volkswagen-tdi'],
    symptomIds: ['engine-misfire', 'loss-of-power', 'exhaust-warning'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'https://www.volkswagen-newsroom.com/en/the-new-golf-world-premiere-18074/the-new-models-at-a-glance-18075', 'https://www.volkswagen-newsroom.com/en/press-releases/clean-and-cultivated-the-20-tdi-engine-with-new-euro-6d-emission-standard-6721'],
    scope: 'A fitted engine and UAE or import specification are required before diagnostic tests or supported parts operations are proposed.',
  },
  {
    id: 'volkswagen:electrical-repair',
    modelIds: ['volkswagen:golf'],
    componentIds: ['head-unit', 'infotainment-display', 'wiring-harness'],
    systemIds: ['volkswagen-mib-infotainment'],
    symptomIds: ['screen-black', 'screen-restarting', 'bluetooth-not-connecting', 'no-audio'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'https://www.volkswagen-newsroom.com/en/press-releases/enhanced-power-and-speed-volkswagen-takes-voice-control-in-the-golf-to-a-new-level-7698'],
    scope: 'Model-specific assessment copy improves an existing noindex electrical destination; connected functions, parts and software depend on the particular Golf equipment.',
  },
  {
    id: 'jetour:engine-diagnostics',
    modelIds: ['jetour:t2', 'jetour:t2-i-dm'],
    componentIds: ['engine-control-unit', 'transmission-mechatronics', 'battery-management-module'],
    systemIds: ['jetour-t2-dct', 'jetour-t2-i-dm'],
    symptomIds: ['rough-idle', 'gearbox-jerking', 'dashboard-warning'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'https://www.jetouruae.com/static/pdfs/jetour-t2-2025my-04.11.2024.pdf#page=12', 'https://www.jetouruae.com/static/pdfs/jetour-t2idm-2026.pdf#page=2'],
    scope: 'Existing diagnostic scope differentiates separately documented petrol and PHEV models, with charging, traction and software operations subject to distinct confirmation.',
  },
  {
    id: 'rox:engine-diagnostics',
    modelIds: ['rox:rox-01'],
    componentIds: ['electric-drive-unit', 'engine-control-unit'],
    systemIds: ['rox-01-range-extender'],
    symptomIds: ['dashboard-warning', 'loss-of-power'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'src/data/brand-optimization/hubs/rox.ts', 'https://www.roxmotor.com/en/rox01/configuration/'],
    scope: 'Customer intake clarifies the documented range extender architecture without broadening the established diagnostic service or authorizing high-voltage operations.',
  },
  {
    id: 'volvo:engine-diagnostics',
    modelIds: ['volvo:xc60', 'volvo:xc90', 'volvo:ex30'],
    componentIds: ['low-voltage-battery', 'wiring-harness', 'network-gateway'],
    systemIds: ['volvo-vida'],
    symptomIds: ['dashboard-warning', 'module-communication-error', 'battery-warning'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'src/data/brand-optimization/hubs/volvo.ts', 'https://www.volvotechinfo.com/vida'],
    scope: 'VIDA identifies the manufacturer platform and does not authorize any tool access or active functions; exact scope depends on the vehicle and operation.',
  },
  {
    id: 'maybach:electrical-repair',
    modelIds: ['maybach:maybach-s-580', 'maybach:maybach-s-680'],
    componentIds: ['infotainment-display', 'wiring-harness'],
    systemIds: ['mercedes-benz-mbux'],
    symptomIds: ['screen-black', 'touchscreen-not-responding', 'module-communication-error'],
    evidence: ['src/lib/seo-registry/taxonomy.ts', 'src/data/brand-optimization/hubs/maybach.ts', 'https://media.mercedes-benz.com/en/article/880466b3-bed4-41fa-bda2-6041b45c53c3'],
    scope: 'The distinct Maybach electrical owner adds conditional comfort and fitted MBUX guidance with no change to the protected Mercedes technical routes.',
  },
  {
    id: 'cadillac:engine-diagnostics',
    modelIds: ['cadillac:escalade', 'cadillac:lyriq'],
    symptomIds: ['dashboard-warning', 'rough-idle', 'loss-of-power'],
    evidence: ['src/lib/seo-registry/inventory.ts', 'src/data/brand-optimization/hubs/cadillac.ts', 'https://www.cadillac.com/support/vehicle/dashboard-lights-signals/ev-warning-light'],
    scope: 'Diagnostic intake covers properly identified vehicle systems and directs electric high-voltage alerts to a qualified route without claiming an operation.',
  },
  {
    id: 'bmw:ac-repair',
    modelIds: ['bmw:x5', 'bmw:3-series'],
    componentIds: ['blower-motor', 'blend-door-actuator', 'ac-condenser'],
    symptomIds: ['weak-airflow', 'ac-not-cooling'],
    evidence: ['src/data/bmwModelPages.ts', 'src/data/diagnosticsAcBrandContent.ts', 'docs/seo/L2/06-master-component-register.csv'],
    scope: 'Cabin performance checks depend on the climate equipment. Hybrid and EV compressor work requires separate confirmation.',
  },
  {
    id: 'rox:oil-change',
    modelIds: ['rox:rox-01'],
    systemIds: ['rox-01-range-extender'],
    componentIds: ['engine-oil-seal'],
    symptomIds: ['oil-leak', 'dashboard-warning'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'src/data/electrifiedServiceCopy.ts', 'src/data/roxHubContent.ts'],
    scope: 'Generator-engine maintenance only. This path does not establish electric drive, traction battery or charging capability.',
  },
  {
    id: 'byd:oil-change',
    modelIds: ['byd:seal-u-dm-i', 'byd:atto-3', 'byd:dolphin'],
    systemIds: ['byd-super-dm-i'],
    symptomIds: ['oil-leak'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'src/data/electrifiedServiceCopy.ts'],
    scope: 'Hybrid combustion engine only; battery-electric models are excluded from this operation.',
  },
  {
    id: 'genesis:oil-change',
    modelIds: ['genesis:g80', 'genesis:gv70', 'genesis:gv80', 'genesis:gv60'],
    symptomIds: ['oil-leak', 'oil-consumption'],
    evidence: ['src/data/brand-optimization/hubs/genesis.ts', 'docs/seo/L2/04-master-brand-register.csv', 'docs/seo/L2/06-master-component-register.csv'],
    scope: 'Confirm fitted combustion engine. GV60 and other explicitly battery-electric variants are exclusions.',
  },
  {
    id: 'hummer:oil-change',
    modelIds: ['hummer:h2', 'hummer:h3', 'hummer:hummer-ev-pickup'],
    symptomIds: ['oil-leak', 'oil-consumption'],
    evidence: ['src/data/brand-optimization/hubs/hummer.ts', 'src/data/brandServices.ts'],
    scope: 'H2/H3 combustion engine maintenance only. Hummer EV is excluded.',
  },
  {
    id: 'tesla:battery-replacement',
    modelIds: ['tesla:model-3', 'tesla:model-y', 'tesla:model-s'],
    componentIds: ['low-voltage-battery'],
    systemIds: ['tesla-low-voltage'],
    symptomIds: ['battery-warning', 'electrical-malfunction'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'src/data/electrifiedServiceCopy.ts'],
    scope: 'Low-voltage system assessment. Replacement is conditional. Traction-battery work is outside the advertised scope.',
  },
  {
    id: 'tesla:ac-repair',
    modelIds: ['tesla:model-3', 'tesla:model-y'],
    systemIds: ['tesla-hvac'],
    componentIds: ['ac-compressor', 'blower-motor', 'cabin-filter'],
    symptomIds: ['ac-not-cooling', 'weak-airflow', 'ac-noise'],
    evidence: ['docs/seo/L2/07-manufacturer-system-register.csv', 'src/data/electrifiedServiceCopy.ts'],
    scope: 'Cabin airflow and symptom intake. High-voltage climate-system access needs separate confirmation.',
  },
  {
    id: 'porsche:ac-repair',
    modelIds: ['porsche:911', 'porsche:cayenne', 'porsche:taycan'],
    componentIds: ['ac-compressor', 'ac-condenser', 'blend-door-actuator'],
    symptomIds: ['ac-not-cooling', 'weak-airflow'],
    evidence: ['src/data/brand-optimization/hubs/porsche.ts', 'src/data/porscheP2Content.ts', 'docs/seo/L2/06-master-component-register.csv'],
    scope: 'Preserve the Porsche service owner. Confirm climate equipment. High-voltage Taycan scope is separate.',
  },
  {
    id: 'bentley:ac-repair',
    modelIds: ['bentley:bentayga-ewb', 'bentley:flying-spur'],
    componentIds: ['blend-door-actuator', 'blower-motor'],
    symptomIds: ['weak-airflow', 'ac-not-cooling'],
    evidence: ['src/data/bentleyHubContent.ts', 'src/pages/BrandServicePage.tsx', 'docs/seo/L2/06-master-component-register.csv'],
    scope: 'Rear-cabin and multi-zone complaint intake. Confirm configuration and available functions before work.',
  },
  {
    id: 'ferrari:body-repair',
    modelIds: ['ferrari:488', 'ferrari:296-gtb'],
    componentIds: ['body-panel'],
    evidence: ['src/data/brand-optimization/hubs/ferrari.ts', 'docs/seo/L2/06-master-component-register.csv', 'docs/seo/L4/09-workshop-capability-review.csv'],
    scope: 'Visible finish and panel inspection only pending body material, structural and calibration decisions.',
  },
  {
    id: 'defender:tire-repair',
    modelIds: ['defender:defender-90', 'defender:defender-110', 'defender:defender-130'],
    componentIds: ['tyre', 'wheel', 'tpms-sensor'],
    symptomIds: ['uneven-tyre-wear', 'car-pulling'],
    evidence: ['src/data/r1HubContent.ts', 'src/data/brand-optimization/hubs/defender.ts', 'docs/seo/L2/06-master-component-register.csv'],
    scope: 'Inspect the fitted tyre and wheel. Repairability and load specification must be confirmed for the exact vehicle.',
  },
  {
    id: 'porsche:tire-repair',
    modelIds: ['porsche:911-gt3', 'porsche:911-carrera', 'porsche:cayenne'],
    componentIds: ['tyre', 'wheel', 'tpms-sensor'],
    symptomIds: ['uneven-tyre-wear', 'steering-vibration'],
    evidence: ['src/data/porscheP2Content.ts', 'src/data/brandServices.ts', 'docs/seo/L2/06-master-component-register.csv'],
    scope: 'Vehicle-specific fitment assessment. Tyre compatibility, repairability and wheel fastener procedure need confirmation.',
  }
];
