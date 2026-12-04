import type { ServiceOptimization } from './types';

const taxonomy = 'docs/seo/L2/06-master-component-register.csv, 07-manufacturer-system-register.csv and 08-master-symptom-register.csv';
const exhaustSafety = 'https://www.gov.uk/guidance/mot-inspection-manual-for-private-passenger-and-light-commercial-vehicles/6-body-structure-and-attachments';
const tyreSafety = 'https://www.nhtsa.gov/vehicle-safety/tires';
const oilSpecification = 'https://www.api.org/products-and-services/engine-oil/documents/motor-oil-guide';
const mercedesServiceGuidance = 'https://www.mercedes-benz.co.uk/passengercars/services/services-repair.html?owda=w205';
const mercedesManual = 'https://www.mercedes-benz.co.uk/passengercars/services/manuals.html/e-class-estate-2020-08-s213-mbux/online-manual';

export const mechanicalMaintenance: readonly ServiceOptimization[] = [
  {
    id: 'mechanical-repair-dubai',
    batch: 'L3.4',
    componentIds: ['engine-mount', 'timing-chain', 'turbocharger', 'head-gasket', 'spark-plug', 'ignition-coil', 'engine-oil-seal', 'radiator', 'water-pump', 'thermostat', 'cooling-fan', 'transfer-case', 'differential', 'cv-joint'],
    symptomIds: ['engine-overheating', 'engine-misfire', 'rough-idle', 'engine-knocking', 'oil-leak', 'loss-of-power', 'driveline-binding'],
    systemIds: ['bmw-xdrive', 'audi-quattro'],
    evidence: [taxonomy, 'src/data/services.ts mechanical repair scope and vehicle intake'],
    en: {
      title: 'Engine & Mechanical Repair Dubai | DIGI-TEC',
      description: 'Engine and mechanical repair in Al Quoz, Dubai. Request an inspection for overheating, oil leaks, misfires, knocking or drivetrain vibration.',
      heading: 'Engine & Mechanical Repair in Dubai',
      intro: 'Tell us whether the fault appears at idle, on a cold start, under acceleration or at a particular road speed. That distinction helps separate engine faults from a mount, axle or drivetrain concern.',
      sections: [
        {
          heading: 'What we check for overheating, leaks and uneven running',
          paragraphs: [
            'An overheating engine may need checks of the radiator, coolant pump, thermostat or cooling fan. Coolant loss or overheating alone does not establish a failed head gasket. If the vehicle displays an overheating stop warning, pull over safely and follow the warning in the vehicle handbook.',
            'Misfires and a rough idle may involve spark plugs or ignition coils on petrol engines, fuelling or another cause. A cold-start rattle can justify checking the timing chain where fitted. With reduced power or an oil leak, we use the findings to decide whether the turbocharger, an oil seal or another component requires attention.',
          ],
          links: [
            { path: '/blog/engine-overheating-dubai-what-to-do', label: 'What to do if your engine overheats' },
            { path: '/services/car-diagnostics-dubai', label: 'Vehicle diagnostic and warning-light checks' },
          ],
        },
        {
          heading: 'Engine mounts and drivetrain vibration',
          paragraphs: [
            'Vibration at idle can point towards uneven engine running or a worn mount. Shudder that changes with road speed, load or turning can instead direct checks towards the CV joints, differential or transfer case where fitted.',
            'BMW xDrive and Audi quattro use different hardware depending on the model and generation. We identify the actual drivetrain before recommending work. Internal engine repair and any rebuild are quoted only after the workshop confirms the fault, engine, equipment and parts scope.',
          ],
          links: [
            { path: '/brands/audi-service-dubai/mechanical-repair', label: 'Audi mechanical repair and drivetrain checks' },
            { path: '/services/mercedes-mechanical-repair-dubai', label: 'Mercedes engine and mechanical assessment' },
          ],
        },
      ],
      enquiry: 'Share the make, model, year, mileage and when the symptom happens. Include the exact warning message if one appeared.',
    },
    ar: {
      title: 'إصلاح محرك السيارة والأعطال الميكانيكية في دبي | ديجي تيك',
      description: 'فحص وإصلاح الأعطال الميكانيكية في القوز، دبي، عند ارتفاع حرارة المكينة أو تهريب الزيت أو التقطيع أو الطقطقة أو الاهتزاز أثناء السير.',
      heading: 'إصلاح محرك السيارة والأعطال الميكانيكية في دبي',
      intro: 'اذكر متى يظهر العطل: عند التشغيل البارد، أو والسيارة واقفة، أو عند الدعس، أو على سرعة معيّنة. يساعد هذا الوصف على التفريق بين عطل المحرك ومشكلة في قواعده أو المحاور أو نظام الدفع.',
      sections: [
        {
          heading: 'فحص حرارة المكينة وتهريب الزيت والتقطيع',
          paragraphs: [
            'عند ارتفاع الحرارة قد نحتاج إلى فحص الرديتر أو طرمبة الماء أو الثرموستات أو مروحة التبريد. نقص سائل التبريد أو ارتفاع الحرارة وحده لا يعني تلف وجه رأس المكينة. إذا ظهرت رسالة تطلب التوقف بسبب حرارة المحرك، توقف في مكان آمن واتبع تعليمات دليل السيارة.',
            'قد يرتبط التقطيع أو عدم ثبات دوران المحرك وهو واقف بالبواجي أو كويلات الإشعال في محركات البنزين، أو بتغذية الوقود أو بسبب آخر. وقد تستدعي طقطقة التشغيل البارد فحص سلسلة التوقيت في المحرك المجهز بها. يحدد الفحص ما إذا كان ضعف العزم أو تهريب الزيت مرتبطًا بالتيربو أو بإحدى جلد الزيت أو بمكوّن آخر.',
          ],
          links: [
            { path: '/ar/blog/engine-overheating-dubai-what-to-do', label: 'ماذا تفعل إذا ارتفعت حرارة المحرك؟' },
            { path: '/ar/services/car-diagnostics-dubai', label: 'تشخيص أعطال السيارة ولمبات التحذير' },
          ],
        },
        {
          heading: 'الفرق بين رجفة المحرك ورجة نظام الدفع',
          paragraphs: [
            'قد تكون الرجفة والسيارة واقفة من عدم انتظام دوران المحرك أو من إحدى قواعده. أما الاهتزاز الذي يتغير مع سرعة السيارة أو الدعس أو الالتفاف، فقد يتطلب فحص رؤوس العكوس أو الدفرنس أو علبة التحويل إن وُجدت.',
            'تختلف مكونات BMW xDrive وأودي quattro باختلاف الطراز والجيل. نحدد نظام الدفع الفعلي قبل اقتراح العمل، ولا يُسعّر إصلاح المحرك الداخلي أو إعادة بنائه قبل معرفة سبب العطل وتأكيد نطاق العمل والقطع والأدوات المناسبة.',
          ],
          links: [
            { path: '/ar/brands/audi-service-dubai/mechanical-repair', label: 'فحص ميكانيكا أودي ونظام الدفع' },
            { path: '/ar/services/mercedes-mechanical-repair-dubai', label: 'فحص محرك مرسيدس والأعطال الميكانيكية' },
          ],
        },
      ],
      enquiry: 'أرسل الماركة والطراز والسنة والممشى، واذكر متى يبدأ العطل ونص رسالة التحذير إن ظهرت.',
    },
  },
  {
    id: 'exhaust-repair-dubai',
    batch: 'L3.4',
    componentIds: ['exhaust-flex-pipe', 'muffler', 'exhaust-valve', 'catalytic-converter', 'oxygen-sensor', 'diesel-particulate-filter'],
    symptomIds: ['exhaust-leak', 'exhaust-rattling', 'exhaust-smell', 'loud-exhaust', 'exhaust-warning'],
    evidence: [taxonomy, 'src/data/services.ts exhaust inspection and repair scope', exhaustSafety],
    en: {
      description: 'Exhaust and muffler repair in Al Quoz, Dubai. We investigate rattles, leaks, fumes and warnings before quoting work on the fitted system.',
      intro: 'The first step is locating the leak or noise. A rattle on start-up, a hiss under load and a warning light can come from different parts of the exhaust system.',
      sections: [
        {
          heading: 'Exhaust leak, rattle or warning light?',
          paragraphs: [
            'A hiss, a louder exhaust or soot near a joint can guide inspection of the exhaust pipe, flex section and seals. A rattle over bumps may come from a hanger or heat shield, while an internal muffler rattle needs a different check. Fumes entering the cabin warrant prompt assessment. If you smell exhaust fumes while driving, stop safely and move to fresh air.',
            'On a vehicle fitted with exhaust flap valves, we confirm how the valve is controlled before attributing a change in sound to it. An oxygen sensor code also needs checking for an upstream leak or another fault before a sensor is quoted.',
          ],
        },
        {
          heading: 'When the exhaust needs repair rather than an upgrade',
          paragraphs: [
            'Catalytic converters and diesel particulate filters are assessed only where fitted. An emissions warning does not establish a failed catalyst or a blocked DPF. The repair estimate depends on the leak or fault location, access and the fitted exhaust section.',
            'Exhaust repair applies to vehicles with a combustion exhaust, including compatible hybrids. Battery-electric vehicles do not have a combustion exhaust. Performance exhaust enquiries have a separate owner and assessment.',
          ],
          links: [
            { path: '/services/mercedes-exhaust-repair-dubai', label: 'Mercedes exhaust leak and valve checks' },
            { path: '/tuning', label: 'Performance upgrade enquiries' },
          ],
        },
      ],
      enquiry: 'Tell us when the sound starts, where it seems to come from and whether you noticed fumes, a warning light or a recent impact.',
    },
    ar: {
      title: 'تصليح عادم السيارة والشكمان في دبي | ديجي تيك',
      description: 'فحص وإصلاح عادم السيارة في القوز، دبي. نحدد سبب تهريب الشكمان أو الخشخشة أو رائحة العادم أو تحذير الانبعاثات قبل تسعير الإصلاح.',
      heading: 'إصلاح عادم السيارة والشكمان في دبي',
      intro: 'يبدأ الفحص بتحديد مصدر الصوت أو التهريب. فالخشخشة وقت التشغيل، وصوت النفخ عند الدعس، ولمبة التحذير قد تشير إلى أجزاء مختلفة من نظام العادم.',
      sections: [
        {
          heading: 'كيف نفرّق بين تهريب الشكمان والخشخشة؟',
          paragraphs: [
            'صوت النفخ أو ارتفاع صوت الشكمان أو آثار السواد عند وصلة قد تساعد على تحديد مكان التهريب في الأنبوب أو الوصلة المرنة. الخشخشة عند المطبات قد تأتي من إحدى الحوامل أو الدرع الحراري، أما الخشخشة من داخل كاتم الصوت فتحتاج إلى فحص مختلف. إذا دخلت أبخرة العادم إلى المقصورة وأنت تقود، توقف في مكان آمن وانتقل إلى مكان مفتوح.',
            'في السيارات المجهزة ببلف عادم، نحدد طريقة عمله قبل ربط العطل بتغير الصوت. وقد يظهر كود لحساس الأكسجين بسبب تهريب قبله أو بسبب خلل آخر، لذلك يسبق الفحص قرار الاستبدال.',
          ],
        },
        {
          heading: 'فحص الكاتاليزر وفلتر الديزل ضمن نطاق الإصلاح',
          paragraphs: [
            'نفحص المحوّل الحفاز (الكاتاليزر) وفلتر جسيمات الديزل (DPF) عند وجودهما في السيارة. تحذير الانبعاثات لا يكفي للحكم بتلف الكاتاليزر أو انسداد الفلتر. يتحدد عرض السعر بعد تحديد مكان الخلل وسهولة الوصول إلى الجزء المعني.',
            'الخدمة تخص السيارات المزودة بعادم لمحرك احتراق، بما فيها بعض السيارات الهجينة. أما السيارات الكهربائية بالكامل فلا يوجد فيها عادم لمحرك احتراق. واستفسارات ترقية العادم أو الأداء لها مسار منفصل.',
          ],
          links: [
            { path: '/ar/services/mercedes-exhaust-repair-dubai', label: 'فحص تهريب عادم مرسيدس وبلف الشكمان' },
            { path: '/ar/tuning', label: 'استفسارات تعديل الأداء' },
          ],
        },
      ],
      enquiry: 'اذكر متى يبدأ الصوت ومن أي جهة، وهل ظهرت رائحة عادم أو رسالة تحذير أو حصل اصطدام مؤخرًا.',
    },
  },
  {
    id: 'fuel-system-repair-dubai',
    batch: 'L3.4',
    componentIds: ['fuel-injector', 'fuel-pump', 'high-pressure-fuel-pump', 'fuel-line', 'fuel-pressure-sensor'],
    symptomIds: ['fuel-smell', 'hard-starting', 'engine-hesitation', 'poor-fuel-economy', 'fuel-pressure-warning', 'loss-of-power'],
    systemIds: ['volkswagen-tsi', 'ford-ecoboost'],
    evidence: [taxonomy, 'src/data/services.ts fuel system coverage and estimate boundaries', exhaustSafety],
    en: {
      title: 'Fuel System Repair Dubai | Pump & Injector Checks | DIGI-TEC',
      description: 'Fuel-system assessment in Al Quoz for difficult starts, hesitation, leaks and pressure warnings. Confirm the fitted pump or injector before repair.',
      intro: 'A long crank or hesitation under load does not tell you which part to buy. Fuel supply, pressure control and injector behaviour need to be checked against the exact engine.',
      sections: [
        {
          heading: 'Fuel pressure checks before choosing a pump or injector',
          paragraphs: [
            'We distinguish the supply side from the high-pressure circuit where one is fitted. A pump, restricted supply, regulator, pressure sensor or injector may need investigation. It matters whether the pressure differs from the target during starting, at idle or under load.',
            'Poor fuel economy and reduced power can have causes outside the fuel system. Where the vehicle is fitted with a direct-injection system, including selected Volkswagen TSI or Ford EcoBoost applications, confirm the engine code and fuel system before choosing tests or parts.',
          ],
          links: [
            { path: '/services/car-diagnostics-dubai', label: 'Diagnostic testing when the cause is unclear' },
            { path: '/services/mercedes-fuel-system-repair-dubai', label: 'Mercedes pump and injector assessment' },
          ],
        },
        {
          heading: 'Fuel smell, visible leaks and repair decisions',
          paragraphs: [
            'A strong fuel smell or visible leakage from a line, connection or another part of the fuel system is a safety concern. Stop safely and arrange assistance rather than restarting or driving a vehicle with a suspected fuel leak.',
            'Fuel-system work applies to the combustion side of a compatible vehicle. A fully electric vehicle does not have an engine fuel system. Parts selection, any required calibration and eligibility for replacement are confirmed after diagnosis. Injector rebuilding or coding is assessed separately.',
          ],
        },
      ],
      enquiry: 'Share the make, model, year, fuel type and whether the issue happens on a cold start, after a hot restart or under acceleration.',
    },
    ar: {
      title: 'تصليح نظام الوقود في دبي | فحص الطرمبة والبخاخات | ديجي تيك',
      description: 'فحص نظام الوقود في القوز عند تأخر تشغيل السيارة أو التقطيع عند الدعس أو تهريب الوقود أو تحذير الضغط. نحدد القطعة المعنية قبل الإصلاح.',
      heading: 'إصلاح نظام الوقود في دبي',
      intro: 'تأخر التشغيل أو التقطيع عند الدعس لا يكفي لتحديد القطعة التي تحتاج إلى تبديل. نراجع تغذية الوقود والضغط وعمل البخاخات حسب المحرك.',
      sections: [
        {
          heading: 'فحص ضغط الوقود قبل تبديل الطرمبة أو البخاخات',
          paragraphs: [
            'نفرّق بين دائرة التغذية ودائرة الضغط العالي إن وُجدت. قد يستدعي العطل فحص طرمبة الوقود أو انسداد التغذية أو منظّم الضغط أو حساس الضغط أو أحد البخاخات. المهم معرفة ما إذا كان الضغط الفعلي يختلف عن المطلوب عند التشغيل أو والسيارة واقفة أو عند الدعس.',
            'قد تزيد صرفية البنزين أو يضعف العزم لأسباب خارج نظام الوقود. في محركات الحقن المباشر، ومنها بعض تطبيقات فولكس فاجن TSI وفورد EcoBoost، نحدد رمز المحرك ونوع التجهيز قبل اختيار الفحص أو القطعة.',
          ],
          links: [
            { path: '/ar/services/car-diagnostics-dubai', label: 'تشخيص العطل عند عدم وضوح السبب' },
            { path: '/ar/services/mercedes-fuel-system-repair-dubai', label: 'فحص طرمبة وقود مرسيدس والبخاخات' },
          ],
        },
        {
          heading: 'رائحة الوقود أو التهريب الظاهر',
          paragraphs: [
            'إذا ظهرت رائحة وقود قوية أو تسريب واضح من أحد خطوط الوقود أو وصلاته، توقف في مكان آمن واطلب المساعدة بدل إعادة تشغيل السيارة أو مواصلة القيادة مع احتمال وجود تهريب.',
            'الخدمة تخص منظومة الوقود لمحرك الاحتراق، وهي غير موجودة في السيارة الكهربائية بالكامل. نحدد القطع وأي ضبط مطلوب بعد التشخيص. أما إعادة بناء البخاخات أو ترميزها فيحتاج إلى تأكيد نطاقه بشكل منفصل.',
          ],
        },
      ],
      enquiry: 'أرسل الماركة والطراز والسنة ونوع الوقود، ووضح هل المشكلة عند التشغيل البارد أو بعد إطفاء المحرك وهو حار أو عند الدعس.',
    },
  },
  {
    id: 'mercedes-mechanical-repair-dubai',
    batch: 'L3.4',
    componentIds: ['engine-mount', 'timing-chain', 'engine-oil-seal', 'radiator', 'water-pump', 'thermostat', 'cooling-fan', 'spark-plug', 'ignition-coil'],
    symptomIds: ['engine-overheating', 'oil-leak', 'rough-idle', 'engine-misfire', 'engine-vibration', 'engine-knocking'],
    systemIds: ['mercedes-benz-xentry'],
    evidence: [taxonomy, 'src/data/mercedesServices.ts mechanical repair', 'src/data/mercedesProblemGuides.ts', mercedesManual],
    en: {
      description: 'Mercedes engine and mechanical repair in Al Quoz. Investigate coolant loss, oil leaks, misfires or vibration with tests suited to the fitted engine.',
      intro: 'An oil smell after parking, vibration in Drive and rising temperature in traffic call for different checks. We confirm the fitted Mercedes engine and use the symptom to guide the inspection.',
      sections: [
        {
          heading: 'Mercedes oil leaks, overheating and misfires',
          paragraphs: [
            'Oil can travel down from a seal or housing and collect away from the leak. Cooling checks may include the radiator, coolant pump, thermostat and fan depending on the engine. A low coolant level alone does not identify the leaking part.',
            'When a Mercedes runs roughly, available XENTRY fault data helps direct physical checks. For a petrol-engine misfire, spark plugs and ignition coils are possible causes among several. A cold-start knock or rattle needs its own assessment, including the timing chain where fitted. An engine mount may transmit vibration without causing the misfire.',
          ],
          links: [
            { path: '/mercedes/problems/oil-leak', label: 'Mercedes oil leak guide' },
            { path: '/mercedes/problems/engine-overheating', label: 'Mercedes engine overheating guide' },
            { path: '/services/mercedes-diagnostics-dubai', label: 'Mercedes diagnostics and XENTRY checks' },
          ],
        },
        {
          heading: 'What the workshop needs before quoting',
          paragraphs: [
            'Share the model, year, symptoms and any previous work. The fitted engine and access affect which checks, parts and labour are needed. Internal engine work requires separate confirmation of the fault and repair scope.',
          ],
        },
      ],
      enquiry: 'Tell us if the vibration or noise happens on a cold start, in Drive at idle or during acceleration. Include your current warning message if available.',
    },
    ar: {
      description: 'إصلاح محرك مرسيدس في القوز، دبي. فحص نقص سائل التبريد وتهريب الزيت والتقطيع والرجفة باختبارات مناسبة للمحرك الفعلي.',
      intro: 'رائحة زيت بعد الوقوف، ورجفة والسيارة على وضع D، وارتفاع الحرارة في الزحمة: لكل حالة فحص مختلف. نحدد محرك مرسيدس الفعلي أولًا ثم نختار الفحص حسب الأعراض.',
      sections: [
        {
          heading: 'تهريب زيت مرسيدس وحرارة المحرك والتقطيع',
          paragraphs: [
            'قد ينزل الزيت من إحدى الجلود أو من غطاء أعلى المحرك ويتجمع بعيدًا عن مصدر التسريب. وقد يشمل فحص التبريد الرديتر وطرمبة الماء والثرموستات والمروحة حسب المحرك. نقص سائل التبريد وحده لا يحدد مكان التهريب.',
            'تساعد بيانات XENTRY المتاحة في توجيه الفحص الميداني عند عدم انتظام دوران المحرك. في محركات البنزين قد تكون البواجي أو الكويلات من احتمالات التقطيع. أما طقطقة التشغيل البارد فقد تستدعي فحص سلسلة التوقيت إن وُجدت. وقد تنقل قاعدة المكينة الاهتزاز من دون أن تكون سبب التقطيع.',
          ],
          links: [
            { path: '/ar/blog/engine-overheating-dubai-what-to-do', label: 'التعامل مع ارتفاع حرارة المحرك' },
            { path: '/ar/services/mercedes-diagnostics-dubai', label: 'تشخيص أعطال مرسيدس عبر XENTRY' },
          ],
        },
        {
          heading: 'ما المعلومات التي تساعد قبل تسعير الإصلاح؟',
          paragraphs: [
            'أرسل الطراز والسنة والأعراض والإصلاحات السابقة. يحدد المحرك الفعلي وإمكانية الوصول إليه الفحوص والقطع والعمل المطلوب. ويحتاج إصلاح المحرك الداخلي إلى تأكيد سبب العطل ونطاق العمل بشكل منفصل.',
          ],
        },
      ],
      enquiry: 'وضح هل تظهر الرجفة أو الطقطقة عند التشغيل البارد أو والسيارة واقفة على وضع D أو عند الدعس، وأرسل نص التحذير إن ظهر.',
    },
  },
  {
    id: 'mercedes-exhaust-repair-dubai',
    batch: 'L3.4',
    componentIds: ['exhaust-flex-pipe', 'muffler', 'exhaust-valve', 'oxygen-sensor', 'catalytic-converter', 'diesel-particulate-filter'],
    symptomIds: ['exhaust-leak', 'exhaust-rattling', 'exhaust-warning', 'loud-exhaust', 'exhaust-smell'],
    evidence: [taxonomy, 'src/data/mercedesServices.ts exhaust scope', 'src/data/mercedesArabicServiceContent.ts', exhaustSafety],
    en: {
      description: 'Mercedes exhaust repair in Al Quoz. Check leaks, silencer rattles, fitted exhaust flap valves and sensor warnings before agreeing any repair.',
      intro: 'If the exhaust has become louder or rattles when you change driving mode, tell us whether it also happens on cold start or over bumps. That timing helps distinguish a leak or loose part from a fault in a fitted exhaust flap.',
      sections: [
        {
          heading: 'Mercedes exhaust joints, valves and warning lights',
          paragraphs: [
            'We can inspect joints, flex sections, hangers, the muffler and heat shielding to locate a leak or rattle. Some Mercedes-AMG exhausts have mode-controlled flap valves. The hardware has to be identified before checking a valve or actuator, and a change in exhaust note alone does not confirm a fault.',
            'An oxygen sensor or emissions warning can follow a leak or a separate engine issue. We assess the fitted catalytic converter, or the diesel particulate filter on equipped diesel models, only where the evidence points there. The diagnosis and quoted repair are specific to the installed system.',
          ],
          links: [
            { path: '/services/exhaust-repair-dubai', label: 'Exhaust leak and muffler inspection' },
            { path: '/services/mercedes-diagnostics-dubai', label: 'Mercedes warning-light diagnostics' },
          ],
        },
        {
          heading: 'Repair scope for the fitted Mercedes exhaust',
          paragraphs: [
            'This service covers combustion exhaust concerns. It does not apply to the exhaust of a battery-electric EQ model. A performance exhaust enquiry is a separate request. For fumes in the cabin, stop safely and move to fresh air.',
          ],
        },
      ],
      enquiry: 'Send the model, year and when the sound changes. Mention any recent impact or exhaust work and copy the exact warning message.',
    },
    ar: {
      description: 'إصلاح عادم مرسيدس في القوز، دبي. فحص تهريب الشكمان والخشخشة وبلف العادم في السيارات المجهزة به وتحذيرات الحساسات قبل الاتفاق على الإصلاح.',
      intro: 'إذا تغيّر صوت عادم مرسيدس مع تبديل وضع القيادة، اذكر هل يظهر أيضًا عند التشغيل البارد أو فوق المطبات. توقيت الصوت يساعدنا في تحديد مكان الفحص.',
      sections: [
        {
          heading: 'فحص وصلات عادم مرسيدس وبلف الشكمان',
          paragraphs: [
            'نفحص الوصلات والجزء المرن والحوامل وكاتم الصوت والدرع الحراري لتحديد مصدر التهريب أو الخشخشة. بعض سيارات مرسيدس AMG مزودة ببلف عادم يتغير حسب وضع القيادة. نتحقق أولًا من التجهيز الفعلي، لأن اختلاف الصوت وحده لا يعني وجود عطل في البلف.',
            'قد يكون لتحذير حساس الأكسجين أو الانبعاثات علاقة بتهريب في العادم أو بعطل آخر في المحرك. ننظر في حالة الكاتاليزر أو فلتر جسيمات الديزل في الطرازات المجهزة بهما عندما تشير نتائج الفحص إليهما. ويعتمد الإصلاح المقترح على النظام المركب في السيارة.',
          ],
          links: [
            { path: '/ar/services/exhaust-repair-dubai', label: 'فحص تهريب العادم وكاتم الصوت' },
            { path: '/ar/services/mercedes-diagnostics-dubai', label: 'تشخيص لمبات التحذير في مرسيدس' },
          ],
        },
        {
          heading: 'تحديد نطاق إصلاح العادم',
          paragraphs: [
            'الخدمة تخص عادم محرك الاحتراق، ولا يوجد مثل هذا العادم في طرازات EQ الكهربائية بالكامل. أما تعديل عادم الأداء فله استفسار مختلف. إذا دخلت أبخرة العادم إلى المقصورة، توقف بأمان وانتقل إلى مكان مفتوح.',
          ],
        },
      ],
      enquiry: 'أرسل الطراز والسنة وحدد متى يتغير الصوت. اذكر إن تعرضت السيارة لصدمة أو عمل سابق في الشكمان، وانقل رسالة التحذير إن ظهرت.',
    },
  },
  {
    id: 'mercedes-fuel-system-repair-dubai',
    batch: 'L3.4',
    componentIds: ['fuel-line', 'fuel-pump', 'high-pressure-fuel-pump', 'fuel-injector', 'fuel-pressure-sensor'],
    symptomIds: ['hard-starting', 'fuel-smell', 'fuel-pressure-warning', 'engine-hesitation', 'engine-misfire', 'loss-of-power'],
    systemIds: ['mercedes-benz-xentry'],
    evidence: [taxonomy, 'src/data/mercedesServices.ts fuel system checks', 'src/data/mercedesArabicServiceContent.ts', mercedesManual],
    en: {
      description: 'Mercedes fuel-system repair assessment in Al Quoz for difficult starts, poor power, leaks and pressure warnings. Confirm pump and injector fitment.',
      intro: 'Tell us if the engine struggles to start after a night parked, after a brief stop with the engine warm or only under load. Those clues help distinguish the tests needed for a Mercedes fuel-system fault.',
      sections: [
        {
          heading: 'Which Mercedes fuel-system checks make sense?',
          paragraphs: [
            'The engine and injection design determine whether checks cover a supply pump, high-pressure pump, rail pressure sensor, injectors or fuel lines. Where available, XENTRY readings help compare target and actual pressure; checks for leaks and the condition under which the fault occurs help confirm the next step.',
            'Injector or pump replacement is quoted after the faulty part and precise fitment are confirmed. If the work requires injector coding or another adaptation, the workshop confirms the function and access before including it.',
          ],
          links: [
            { path: '/mercedes/problems/wont-start', label: 'Mercedes no-start symptom guide' },
            { path: '/services/mercedes-diagnostics-dubai', label: 'Mercedes diagnostics and fault tracing' },
          ],
        },
        {
          heading: 'Fuel leaks and engine compatibility',
          paragraphs: [
            'For a suspected fuel leak, stop safely and arrange assistance before attempting to restart. Fuel work on a compatible hybrid refers to its combustion engine only. A fully electric model needs a different diagnosis.',
          ],
        },
      ],
      enquiry: 'Send the model, year, fuel type, warning and recent fuel-system work. Specify if the fault began after refuelling or after the car had warmed up.',
    },
    ar: {
      description: 'فحص نظام وقود مرسيدس في القوز عند تأخر التشغيل أو ضعف العزم أو التهريب أو تحذير ضغط الوقود. نحدد نوع الطرمبة والبخاخ قبل الإصلاح.',
      intro: 'يفيدنا أن تذكر هل يتأخر التشغيل بعد وقوف السيارة طوال الليل، أو بعد توقف قصير والمحرك حار، أو أن المشكلة لا تظهر إلا عند الدعس.',
      sections: [
        {
          heading: 'ما الذي نفحصه في نظام وقود مرسيدس؟',
          paragraphs: [
            'حسب المحرك ونظام الحقن، قد يشمل الفحص طرمبة التغذية أو طرمبة الضغط العالي أو حساس ضغط الوقود أو البخاخات أو خطوط الوقود. تساعد قراءات XENTRY المتاحة على مقارنة الضغط الفعلي بالمطلوب. ثم تحدد ظروف ظهور العطل ونتيجة فحص التهريب الخطوة التالية.',
            'لا يُقترح تبديل البخاخ أو الطرمبة قبل تحديد القطعة المعطلة ومطابقتها للمحرك. وإذا احتاج العمل إلى ترميز البخاخ أو ضبط آخر، تؤكد الورشة أولًا توفر الوظيفة وإمكانية تنفيذها.',
          ],
          links: [
            { path: '/ar/services/mercedes-diagnostics-dubai', label: 'تشخيص أعطال مرسيدس وتحديد سبب التحذير' },
            { path: '/ar/services/fuel-system-repair-dubai', label: 'فحص تغذية الوقود وضغط الحقن' },
          ],
        },
        {
          heading: 'التعامل مع تهريب الوقود وتأكيد نوع المحرك',
          paragraphs: [
            'عند الاشتباه بتهريب الوقود، توقف في مكان آمن واطلب المساعدة قبل محاولة إعادة التشغيل. فحص الوقود في السيارة الهجينة المعنية يخص محرك الاحتراق فيها فقط. السيارة الكهربائية بالكامل تحتاج إلى مسار تشخيص مختلف.',
          ],
        },
      ],
      enquiry: 'أرسل الطراز والسنة ونوع الوقود ونص التحذير، وأخبرنا إن بدأت المشكلة بعد التعبئة أو بعد أن يسخن المحرك.',
    },
  },
  {
    id: 'car-service-dubai',
    batch: 'L3.6',
    componentIds: ['cabin-filter', 'brake-pad', 'tyre', 'low-voltage-battery'],
    symptomIds: ['uneven-tyre-wear', 'dashboard-warning'],
    evidence: [taxonomy, 'src/data/services.ts scheduled maintenance and vehicle-specific checks', mercedesServiceGuidance],
    en: {
      description: 'Scheduled car service in Al Quoz, Dubai. Use your service history, mileage and schedule to agree the filters, fluids and checks that are due.',
      intro: 'Bring the mileage, last service record and the wording of any dashboard reminder. We use those details to identify which maintenance items are due for the exact vehicle.',
      sections: [
        {
          heading: 'Planning a major or minor car service',
          paragraphs: [
            '“Major” and “minor” can mean different things across models. Depending on the schedule, the estimate may cover an engine oil and filter service, the cabin filter, other specified fluids or condition checks such as brake pad wear, tyres and the low-voltage battery.',
            'For a Mercedes Service A or B reminder, confirm what the specific model calls for. For other makes, use the applicable service schedule. Resetting a reminder or updating a digital record depends on the completed work and available access.',
          ],
          links: [
            { path: '/services/oil-change-dubai', label: 'Engine oil and filter service' },
            { path: '/blog/mercedes-benz-maintenance-guide-dubai', label: 'Mercedes scheduled maintenance guide' },
          ],
        },
        {
          heading: 'When to request a separate inspection',
          paragraphs: [
            'Point out uneven tyre wear or a warning that is unrelated to planned maintenance. The workshop can explain which scheduled items are due and which symptoms need separate diagnosis. Engine oil service only applies to a fitted combustion engine. Other vehicle architectures have different schedules.',
          ],
          links: [
            { path: '/services/tire-repair-dubai', label: 'Tyre wear and pressure assessment' },
            { path: '/services/car-diagnostics-dubai', label: 'Diagnosis for an active warning' },
          ],
        },
      ],
      enquiry: 'Share the model, year, mileage, last completed service and the reminder shown by the vehicle. We will use them to clarify the work that is due.',
    },
    ar: {
      title: 'صيانة السيارات الدورية في دبي | ديجي تيك',
      description: 'صيانة سيارات دورية في القوز، دبي. نراجع جدول الصيانة والممشى وآخر سيرفس لتحديد الفلاتر والسوائل والفحوص المطلوبة.',
      heading: 'صيانة السيارات الدورية في دبي',
      intro: 'جهّز قراءة العداد وسجل آخر صيانة ونص أي تنبيه ظاهر على الطبلون. بهذه المعلومات نحدد ما حلّ موعده لسيارتك.',
      sections: [
        {
          heading: 'ما الفرق بين الصيانة الكبيرة والصيانة الخفيفة؟',
          paragraphs: [
            'تختلف مسميات السيرفس الكبير والخفيف بحسب الطراز. قد يشمل عرض السعر زيت المحرك وفلتر الزيت، أو فلتر المكيف، أو سوائل أخرى يحددها الجدول، أو فحص تآكل فحمات الفرامل والإطارات وبطارية الجهد المنخفض.',
            'عند ظهور تنبيه Service A أو Service B في مرسيدس، نراجع متطلبات الطراز. ولكل ماركة جدولها. يعتمد تصفير التنبيه أو تحديث السجل الرقمي على العمل الذي تم وإمكانية الوصول إلى الوظيفة المناسبة.',
          ],
          links: [
            { path: '/ar/services/oil-change-dubai', label: 'خدمة تغيير زيت المحرك والفلتر' },
            { path: '/ar/blog/mercedes-benz-maintenance-guide-dubai', label: 'دليل الصيانة الدورية لمرسيدس' },
          ],
        },
        {
          heading: 'متى تحتاج السيارة إلى فحص منفصل؟',
          paragraphs: [
            'اذكر إذا كان تآكل الكفرات غير متساوٍ أو ظهرت لمبة تحذير لا تتعلق بموعد السيرفس. نوضح ما يدخل في الصيانة الدورية وما يحتاج إلى تشخيص مستقل. تغيير زيت المحرك يخص السيارة المجهزة بمحرك احتراق، وللسيارات الأخرى جداولها الخاصة.',
          ],
          links: [
            { path: '/ar/services/tire-repair-dubai', label: 'فحص تآكل الإطارات وفقدان الضغط' },
            { path: '/ar/services/car-diagnostics-dubai', label: 'تشخيص لمبة تحذير نشطة' },
          ],
        },
      ],
      enquiry: 'أرسل الطراز والسنة والممشى، وآخر صيانة تمت ونص رسالة التذكير، لتحديد العمل المطلوب الآن.',
    },
  },
  {
    id: 'oil-change-dubai',
    batch: 'L3.6',
    componentIds: ['engine-oil-seal'],
    symptomIds: ['oil-leak', 'oil-consumption'],
    evidence: [taxonomy, 'src/data/oilChangeContent.ts established oil scope and protected metadata', 'docs/seo/L2/11-canonical-url-ownership.csv', oilSpecification],
    en: {
      intro: 'Before an oil change, we check the oil approval, viscosity and fill quantity specified for the fitted engine. A grade such as 5W-30 does not identify the approval by itself.',
      sections: [
        {
          heading: 'An oil change, a top-up or an oil leak inspection?',
          paragraphs: [
            'A scheduled oil change replaces the engine oil and filter. A top-up addresses the immediate level but does not replace scheduled maintenance. An oil stain or repeated loss of level can require inspection of an oil seal, housing or another source before choosing a repair.',
            'If the dashboard says to stop because of oil pressure, pull over safely and follow the vehicle handbook. An oil change is not a substitute for diagnosing an oil pressure warning.',
          ],
          links: [
            { path: '/services/mechanical-repair-dubai', label: 'Mechanical inspection for a recurring oil leak' },
            { path: '/services/car-service-dubai', label: 'Scheduled maintenance beyond an oil change' },
          ],
        },
        {
          heading: 'What makes oil-change estimates different?',
          paragraphs: [
            'The estimate depends on the required oil approval, fill quantity, filter and any specified seal or washer. On a compatible hybrid, this service is for the combustion engine only. A fully electric vehicle does not have engine oil to change.',
          ],
          links: [
            { path: '/brands/bmw-service-dubai/oil-change', label: 'BMW vehicle-specific oil service' },
            { path: '/services/mercedes-oil-change-dubai', label: 'Mercedes oil approval and filter service' },
          ],
        },
      ],
      enquiry: 'Share the model, year, mileage and the last oil-change record if available. Tell us if the oil level keeps dropping or you saw a warning.',
    },
    ar: {
      title: 'تغيير زيت المحرك والفلتر في دبي | ديجي تيك',
      description: 'تغيير زيت السيارة والفلتر في القوز، دبي، حسب موافقة الشركة ولزوجة الزيت والكمية المناسبة للمحرك. أرسل بيانات السيارة لعرض السعر.',
      heading: 'تغيير زيت المحرك والفلتر في دبي',
      intro: 'قبل التغيير نحدد موافقة الشركة المصنّعة ولزوجة الزيت وكميته حسب المحرك. كتابة 5W-30 على العبوة توضح اللزوجة، لكنها لا تكفي لتحديد موافقة الزيت.',
      sections: [
        {
          heading: 'تغيير الزيت أو تزويده أو فحص التهريب؟',
          paragraphs: [
            'يشمل تغيير الزيت الدوري استبدال زيت المحرك والفلتر. تزويد الزيت يعالج انخفاض المستوى وقتها، لكنه لا يغني عن التغيير الدوري. أما بقع الزيت أو تكرر نقص المستوى فقد يستدعي فحص إحدى جلد الزيت أو غطائها أو البحث عن مصدر آخر للتسريب.',
            'إذا ظهرت رسالة تطلب التوقف بسبب ضغط الزيت، توقف في مكان آمن واتبع تعليمات دليل السيارة. تغيير الزيت لا يقوم مقام تشخيص تحذير ضغط الزيت.',
          ],
          links: [
            { path: '/ar/services/mechanical-repair-dubai', label: 'فحص الأعطال الميكانيكية عند تكرر تهريب الزيت' },
            { path: '/ar/services/car-service-dubai', label: 'الصيانة الدورية وما يدخل فيها غير الزيت' },
          ],
        },
        {
          heading: 'ما الذي يحدد سعر تغيير الزيت؟',
          paragraphs: [
            'يعتمد السعر على موافقة زيت المحرك وكميته والفلتر وأي جلدة أو حلقة إحكام تحددها الشركة. خدمة الزيت تخص محرك الاحتراق في السيارة الهجينة المعنية. السيارة الكهربائية بالكامل لا تحتوي على زيت محرك من هذا النوع.',
          ],
          links: [
            { path: '/ar/brands/bmw-service-dubai/oil-change', label: 'تغيير زيت BMW حسب المحرك' },
            { path: '/ar/services/mercedes-oil-change-dubai', label: 'تغيير زيت مرسيدس والفلتر حسب الموافقة' },
          ],
        },
      ],
      enquiry: 'أرسل الطراز والسنة والممشى وبيانات آخر تغيير للزيت إن وجدت. اذكر إن كان الزيت ينقص باستمرار أو ظهرت رسالة تحذير.',
    },
  },
  {
    id: 'mercedes-oil-change-dubai',
    batch: 'L3.6',
    componentIds: ['engine-oil-seal'],
    symptomIds: ['oil-leak', 'oil-consumption'],
    evidence: [taxonomy, 'src/data/services.ts Mercedes oil scope', 'docs/seo/L2/11-canonical-url-ownership.csv', mercedesManual, mercedesServiceGuidance],
    en: {
      intro: 'Two Mercedes models can take oil with the same viscosity but require different MB approvals. The engine and its service information determine the correct oil, filter and fill quantity.',
      sections: [
        {
          heading: 'MB oil approval and Service A or B',
          paragraphs: [
            'Agree the MB oil approval and filter for the fitted engine before the oil change. On models with ASSYST PLUS, a Service A or B reminder can refer to additional scheduled work. We check the vehicle and service history before agreeing what is due.',
            'A service reset or digital record update depends on the model, completed work and available access. A compatible plug-in hybrid may need engine oil for its combustion engine. Fully electric EQ models do not have that oil service.',
          ],
          links: [
            { path: '/blog/mercedes-benz-maintenance-guide-dubai', label: 'Mercedes Service A and B maintenance guidance' },
            { path: '/services/car-service-dubai', label: 'Scheduled vehicle maintenance and inspections' },
          ],
        },
        {
          heading: 'Repeated topping-up or oil underneath the car',
          paragraphs: [
            'Repeated loss of oil or a fresh stain can call for a separate leak or consumption inspection. Oil can run away from the original seal or housing, so the place where it drips does not always identify the source.',
          ],
          links: [
            { path: '/mercedes/problems/oil-leak', label: 'Mercedes engine oil leak symptoms' },
          ],
        },
      ],
      enquiry: 'Send the model, year, mileage and ASSYST PLUS reminder if shown. We may request the VIN if it is needed to confirm the fitted engine.',
    },
    ar: {
      intro: 'قد تشترك سيارتا مرسيدس في لزوجة الزيت وتختلفان في موافقة MB المطلوبة. نحدد الزيت والفلتر والكمية حسب المحرك الفعلي وبيانات صيانته.',
      sections: [
        {
          heading: 'موافقة زيت مرسيدس والفرق عن سيرفس A أو B',
          paragraphs: [
            'نراجع موافقة MB المطلوبة ونوع فلتر الزيت قبل الاتفاق على الخدمة. في السيارات المجهزة بنظام ASSYST PLUS قد يدل إشعار Service A أو Service B على وجود أعمال إضافية في جدول الصيانة. نراجع بيانات السيارة وسجلها لتحديد المستحق.',
            'تصفير التنبيه أو تحديث السجل الرقمي يعتمد على الطراز والعمل الذي تم وإمكانية الوصول للوظيفة. في مرسيدس الهجينة المعنية قد يلزم تغيير زيت محرك الاحتراق، أما طرازات EQ الكهربائية بالكامل فلا تحتاج إلى هذه الخدمة.',
          ],
          links: [
            { path: '/ar/blog/mercedes-benz-maintenance-guide-dubai', label: 'دليل صيانة مرسيدس وسيرفس A وB' },
            { path: '/ar/services/car-service-dubai', label: 'الصيانة الدورية وفحوص السيارة' },
          ],
        },
        {
          heading: 'إذا تكرر نقص الزيت أو ظهرت بقعة تحت السيارة',
          paragraphs: [
            'قد يحتاج تكرر نقص الزيت أو ظهور بقعة جديدة إلى فحص التهريب أو الاستهلاك بشكل منفصل. قد يجري الزيت من الجلدة أو الغطاء إلى مكان آخر، لذلك لا يكفي موقع البقعة لتحديد مصدره.',
          ],
          links: [
            { path: '/ar/services/mercedes-mechanical-repair-dubai', label: 'فحص تهريب زيت مرسيدس والأعطال الميكانيكية' },
          ],
        },
      ],
      enquiry: 'أرسل الطراز والسنة والممشى ونص تذكير ASSYST PLUS إن ظهر. نطلب رقم الهيكل فقط إذا احتجناه للتحقق من المحرك.',
    },
  },
  {
    id: 'tire-repair-dubai',
    batch: 'L3.6',
    componentIds: ['tyre', 'wheel', 'tpms-sensor'],
    symptomIds: ['uneven-tyre-wear', 'steering-vibration', 'car-pulling'],
    evidence: [taxonomy, 'src/data/services.ts tyres and puncture repair decision scope', tyreSafety],
    en: {
      description: 'Tyre repair in Al Quoz, Dubai. We assess punctures, pressure loss and uneven wear, then explain repair, fitment or replacement options.',
      heading: 'Tyre Repair & Replacement in Dubai',
      intro: 'Tell us whether one tyre keeps losing pressure, the steering vibrates at a particular speed or the tread is wearing unevenly. Each symptom calls for a different set of checks.',
      sections: [
        {
          heading: 'Where is the tyre losing air?',
          paragraphs: [
            'Pressure can escape through a puncture, a valve or the seal where the tyre meets the wheel. A TPMS warning helps identify a pressure concern. A pressure check and inspection are needed to distinguish an air leak from a sensor issue.',
            'The puncture location, tyre construction, sidewall condition and previous use while underinflated affect whether repair is appropriate. Do not continue driving on a visibly damaged or flat tyre. Arrange safe assistance and follow any fitted run-flat limits in the vehicle handbook.',
          ],
        },
        {
          heading: 'Tyre repair, balancing or alignment?',
          paragraphs: [
            'A speed-related vibration can involve a tyre or wheel imbalance, wheel damage or another fault. Pulling to one side or uneven wear can also involve pressures, suspension or steering. We check the condition before recommending balancing, alignment or replacement.',
            'A replacement needs the specified tyre size, load and speed ratings and any fitment requirements. Wheel condition and the cause of the original wear matter as much as the tyre choice.',
          ],
          links: [
            { path: '/services/steering-repair-dubai', label: 'Steering checks for pulling or vibration' },
            { path: '/services/mercedes-tire-repair-dubai', label: 'Mercedes tyre fitment and pressure checks' },
          ],
        },
      ],
      enquiry: 'Send the tyre size and vehicle details. Mention a pressure warning, where the damage is, or the speed at which the steering vibration starts.',
    },
    ar: {
      title: 'إصلاح الإطارات وتبديل الكفرات في دبي | ديجي تيك',
      description: 'فحص ثقب الكفر ونقص ضغط الهواء والتآكل غير المتساوي في القوز، دبي. نحدد قابلية الإصلاح أو مواصفات الإطار البديل.',
      heading: 'إصلاح الإطارات وتبديل الكفرات في دبي',
      intro: 'اذكر إذا كان الضغط ينقص باستمرار في كفر واحد، أو يهتز الدركسون على سرعة معينة، أو يتآكل النقش بشكل غير متساوٍ. لكل عارض فحص مختلف.',
      sections: [
        {
          heading: 'من أين يخرج الهواء من الكفر؟',
          paragraphs: [
            'قد يخرج الهواء من ثقب أو من بلف الهواء أو عند التقاء الكفر بالجنط. تنبيه نظام مراقبة الضغط TPMS يشير إلى ضرورة التحقق من الضغط. نقيس الضغط ونفحص الإطار للتمييز بين التهريب ومشكلة الحساس.',
            'يعتمد الإصلاح على موقع الثقب وبنية الكفر وحالة الجنب وهل سبق أن سارت السيارة والإطار ناقص الهواء. لا تواصل القيادة بكفر فارغ أو متضرر بوضوح. اطلب المساعدة واتبع حدود القيادة المذكورة في دليل السيارة لإطارات الرن فلات إن كانت مركّبة.',
          ],
        },
        {
          heading: 'متى نحتاج ترصيصًا أو ضبط زوايا العجلات؟',
          paragraphs: [
            'قد تأتي الرجة عند سرعة معيّنة من عدم اتزان الكفر أو الجنط، أو من ضرر في الجنط أو عطل آخر. وقد يرتبط سحب السيارة يمينًا أو يسارًا أو تآكل الكفر من جهة واحدة بالضغط أو التعليق أو الدركسون. يحدد الفحص ما إذا كانت السيارة تحتاج إلى ترصيص أو ضبط زوايا أو تبديل.',
            'إذا لزم التبديل، نراجع المقاس ومؤشري التحمل والسرعة وأي مواصفات خاصة بالسيارة. ونراجع حالة الجنط وسبب التآكل قبل اختيار الكفر البديل.',
          ],
          links: [
            { path: '/ar/services/steering-repair-dubai', label: 'فحص الدركسون عند السحب أو الرجة' },
            { path: '/ar/services/mercedes-tire-repair-dubai', label: 'فحص ضغط ومقاس إطارات مرسيدس' },
          ],
        },
      ],
      enquiry: 'أرسل بيانات السيارة ومقاس الكفر، واذكر مكان الضرر أو تنبيه الضغط أو السرعة التي تبدأ عندها رجة الدركسون.',
    },
  },
  {
    id: 'mercedes-tire-repair-dubai',
    batch: 'L3.6',
    componentIds: ['tyre', 'wheel', 'tpms-sensor'],
    symptomIds: ['uneven-tyre-wear', 'steering-vibration', 'car-pulling'],
    evidence: [taxonomy, 'src/data/mercedesServices.ts Mercedes tyre, MO/MOExtended and TPMS scope', 'src/data/mercedesArabicServiceContent.ts', mercedesManual, tyreSafety],
    en: {
      description: 'Mercedes tyre repair and puncture assessment in Al Quoz. We check pressure loss, uneven wear and the correct fitment before quoting work.',
      intro: 'A Mercedes tyre replacement starts with the exact wheel and tyre specification, especially if the front and rear sizes differ or the current tyres are marked MO or MOExtended.',
      sections: [
        {
          heading: 'Mercedes tyre fitment, run-flats and pressure monitoring',
          paragraphs: [
            'Before replacement, we check front and rear tyre sizes individually, along with load and speed ratings and model-specific markings. MO means Mercedes Original. MOExtended and run-flat requirements depend on the fitment. These markings do not establish that a puncture can be repaired.',
            'A TPMS message may accompany a loss of pressure or a monitoring fault. Check the tyre, valve and wheel before deciding what work, sensor procedure or compatible replacement is required. If there is a flat tyre, bulge or visible damage, follow the vehicle handbook and arrange safe assessment.',
          ],
          links: [
            { path: '/services/tire-repair-dubai', label: 'How we assess punctures and tyre damage' },
          ],
        },
        {
          heading: 'What causes uneven wear or steering vibration?',
          paragraphs: [
            'Wear along one shoulder or steering vibration does not establish an alignment fault. Tyre pressure, wheel balance and wheel condition, steering or suspension may all need checking. Tell us when the symptom started and whether it followed a kerb or pothole impact.',
          ],
          links: [
            { path: '/services/mercedes-suspension-repair-dubai', label: 'Mercedes suspension assessment for tyre wear' },
            { path: '/services/mercedes-steering-repair-dubai', label: 'Mercedes steering checks for pulling and vibration' },
          ],
        },
      ],
      enquiry: 'Send the model, year and front or rear tyre size. Mention any MO marking, impact, pressure warning, repeated pressure loss or vibration.',
    },
    ar: {
      description: 'فحص وإصلاح إطارات مرسيدس في القوز عند ثقب الكفر أو نقص الضغط أو تآكل غير متساوٍ. نتحقق من المقاس ومؤشرات التحمل قبل التسعير.',
      intro: 'نراجع مواصفات الجنط والإطار حسب طراز مرسيدس، خصوصًا إذا كان مقاس الكفر الأمامي يختلف عن الخلفي، أو تظهر علامة MO أو MOExtended على الكفر.',
      sections: [
        {
          heading: 'مقاسات إطارات مرسيدس والرن فلات وحساس الضغط',
          paragraphs: [
            'قبل التبديل، نراجع مقاس كل محور ومؤشري التحمل والسرعة وعلامة الشركة حسب الطراز. تشير MO إلى Mercedes Original، أما الحاجة إلى MOExtended أو الرن فلات فتتبع تجهيز السيارة. وجود العلامة لا يعني أن الثقب قابل للإصلاح.',
            'قد يرتبط تنبيه TPMS بفقدان الضغط أو بعطل في منظومة المراقبة. يسبق فحص الكفر والبلف والجنط قرار إصلاح التهريب أو إجراء الفحص المناسب للحساس أو التبديل. إذا كان الكفر فارغًا أو فيه انتفاخ أو ضرر ظاهر، اتبع دليل السيارة ورتب فحصًا آمنًا.',
          ],
          links: [
            { path: '/ar/services/tire-repair-dubai', label: 'كيف نفحص الثقب وضرر الإطار؟' },
          ],
        },
        {
          heading: 'فحص تآكل الكفر من جهة واحدة أو رجة الدركسون',
          paragraphs: [
            'تآكل أحد الأطراف أو رجفة الدركسون لا يعني أن الخلل في زوايا العجلات وحدها. قد نحتاج إلى مراجعة الضغط، وترصيص العجلات، وحالة الجنط، والتعليق أو الدركسون. اذكر إن بدأت المشكلة بعد صعود رصيف أو المرور فوق حفرة.',
          ],
          links: [
            { path: '/ar/services/mercedes-suspension-repair-dubai', label: 'فحص تعليق مرسيدس عند تآكل الكفرات' },
            { path: '/ar/services/mercedes-steering-repair-dubai', label: 'فحص دركسون مرسيدس عند السحب أو الرجفة' },
          ],
        },
      ],
      enquiry: 'أرسل الطراز والسنة ومقاس الكفر الأمامي أو الخلفي، واذكر علامة MO إن وجدت، وأي صدمة أو تحذير ضغط أو رجفة.',
    },
  },
];
