import type { ServiceOptimization } from './types';

export const electricalExterior: readonly ServiceOptimization[] = [
  {
    id: 'car-diagnostics-dubai',
    batch: 'L3.5',
    componentIds: ['engine-control-unit', 'transmission-control-unit', 'network-gateway'],
    symptomIds: ['check-engine-light', 'engine-misfire', 'wont-start', 'dashboard-warning', 'module-communication-error'],
    evidence: ['src/data/services.ts', 'src/data/queryServiceContent.ts', 'src/lib/seo-registry/taxonomy.ts'],
    en: {
      sections: [
        {
          heading: 'What a diagnostic scan can establish',
          paragraphs: [
            'A scan can show which system detected a fault and, where available, record the operating conditions at the time. A check-engine light, misfire or no-start concern may require different tests even when the dashboard message looks similar. The exact warning, when it appeared and any recent work help focus the first check.',
            'When the engine control unit (ECU), transmission control unit (TCU) or network gateway reports a fault, the investigation may also need physical or electrical checks. Scanning, configuration coding and software programming are separate requests. The fitted unit, required function and authorized access determine the scope that can be quoted.',
          ],
          links: [{ path: '/services/mercedes-diagnostics-dubai', label: 'Mercedes XENTRY diagnostics for supported functions' }],
        },
      ],
    },
    ar: {
      sections: [
        {
          heading: 'ماذا يكشف فحص السيارة بالكمبيوتر؟',
          paragraphs: [
            'تساعد قراءة الأعطال في تحديد النظام الذي سجّل المشكلة، وقد تُظهر ظروف التشغيل وقت ظهورها. لمبة المحرك أو التقطيع أو صعوبة التشغيل قد تتطلب اختبارات مختلفة. اذكر نص التحذير ومتى ظهر وأي إصلاح سبق المشكلة.',
            'إذا ظهر عطل مرتبط بكمبيوتر المحرك ECU أو وحدة تحكم القير TCU أو بوابة الاتصال، فقد يلزم فحص فعلي أو كهربائي لتأكيد السبب. قراءة الأعطال وترميز الإعدادات وبرمجة البرامج إجراءات منفصلة، ويُؤكّد نطاق كل إجراء حسب الوحدة والتجهيز والصلاحيات المتاحة.',
          ],
          links: [{ path: '/ar/services/mercedes-diagnostics-dubai', label: 'فحص مرسيدس بوظائف XENTRY المدعومة' }],
        },
      ],
    },
  },
  {
    id: 'auto-electrical-repair-dubai',
    batch: 'L3.5',
    componentIds: ['alternator', 'starter-motor', 'wiring-harness', 'network-gateway', 'window-regulator'],
    symptomIds: ['battery-drain', 'intermittent-electrical-fault', 'module-communication-error', 'window-stuck'],
    evidence: ['src/data/services.ts', 'src/i18n/ar-generic-services.ts', 'src/lib/seo-registry/taxonomy.ts'],
    en: {
      sections: [
        {
          heading: 'Electrical problems after parking, starting or using an accessory',
          paragraphs: [
            'When a battery goes flat while parked, tell us how long the car stood and what accessories were fitted or used recently. Slow cranking while starting points the investigation toward the battery supply, connections or starter circuit. A charging warning while driving puts the charging equipment and its wiring into the inspection.',
            'If several controls stop working together, a shared ground or a communication fault on the vehicle network, including CAN bus where fitted, can be more relevant than any one control module. For one stuck power window, describe whether it moves or makes a noise. That helps distinguish the regulator or motor from a switch, wiring or supply concern.',
          ],
          links: [{ path: '/services/mercedes-electrical-repair-dubai', label: 'Mercedes electrical and wiring fault tracing' }],
        },
      ],
    },
    ar: {
      title: 'تصليح كهرباء السيارات في دبي | الأسلاك والشحن | ديجي-تك',
      description: 'فحص وإصلاح كهرباء السيارة في القوز، دبي، لأعطال الأسلاك والشحن والتشغيل. نحدد الدائرة المتأثرة ونطاق الإصلاح قبل طلب القطع.',
      sections: [
        {
          heading: 'متى يظهر عطل كهرباء السيارة؟',
          paragraphs: [
            'إذا كانت البطارية تفضى والسيارة واقفة، اذكر مدة الوقوف وأي تجهيزات أُضيفت أو استُخدمت مؤخراً. دوران المحرك ببطء عند التشغيل يوجّه الفحص إلى التغذية والتوصيلات ودائرة السلف، أما تحذير الشحن أثناء السير فيوجّه الفحص إلى منظومة الشحن وأسلاكها.',
            'عند تعطل عدة وظائف معاً، قد يلزم فحص الأرضي المشترك أو شبكة الاتصال CAN bus بحسب التجهيز. إذا تعطلت نافذة واحدة، اذكر هل تتحرك أو يصدر منها صوت؛ فهذا يساعد في التمييز بين آلية الرفع والمحرك والمفتاح والتوصيلات.',
          ],
          links: [{ path: '/ar/services/mercedes-electrical-repair-dubai', label: 'تتبّع أعطال الأسلاك وكهرباء مرسيدس' }],
        },
      ],
    },
  },
  {
    id: 'car-ac-repair-dubai',
    batch: 'L3.5',
    componentIds: ['ac-compressor', 'ac-condenser', 'ac-evaporator', 'blower-motor', 'blend-door-actuator'],
    symptomIds: ['ac-not-cooling', 'weak-airflow', 'ac-noise', 'ac-smell'],
    evidence: ['src/data/services.ts', 'src/data/queryServiceContent.ts', 'src/lib/seo-registry/taxonomy.ts'],
    en: {
      sections: [
        {
          heading: 'Warm AC, weak airflow or cooling that comes and goes',
          paragraphs: [
            'Tell us whether the air stays warm with the fan turned up, the flow from the vents is weak, or the cooling fades when stopped. Warm air at normal fan speed can lead to refrigerant leak, compressor control, condenser or evaporator checks. Weak airflow follows a different path through the cabin filter, blower, vents and fitted controls.',
            'A smell from the vents, a noise that changes with fan speed and a temperature difference across cabin zones are useful clues. Refrigerant specification, compressor design and any electric-drive or high-voltage requirements are confirmed for the exact vehicle before a compatible service is offered.',
          ],
          links: [{ path: '/porsche/problems/ac-not-cooling', label: 'Porsche guide to AC that stops cooling' }],
        },
      ],
    },
    ar: {
      sections: [
        {
          heading: 'مكيف السيارة ما يبرّد أو الهواء ضعيف؟',
          paragraphs: [
            'اذكر هل يبقى الهواء دافئاً مع رفع سرعة المروحة، أو يضعف تدفقه من الفتحات، أو يخفّ التبريد عند الوقوف. الهواء الدافئ مع تدفق طبيعي قد يستدعي فحص التسرب والتحكم بالكمبروسر والمكثف أو المبخر، بينما يوجّه ضعف التدفق الفحص إلى الفلتر ومروحة المقصورة والفتحات والتجهيزات المرتبطة بها.',
            'اذكر أيضاً أي رائحة من الفتحات أو صوت يتغير مع سرعة المروحة أو فرق في الحرارة بين جهات المقصورة. يُحدد نوع غاز التبريد والكمبروسر وأي متطلبات تخص الجهد العالي حسب تجهيز السيارة قبل تأكيد الخدمة المناسبة.',
          ],
          links: [{ path: '/ar/services/mercedes-ac-repair-dubai', label: 'فحص ضعف التبريد في مكيف مرسيدس' }],
        },
      ],
    },
  },
  {
    id: 'battery-replacement-dubai',
    batch: 'L3.5',
    componentIds: ['low-voltage-battery', 'alternator', 'starter-motor'],
    symptomIds: ['battery-drain', 'battery-warning', 'wont-start'],
    evidence: ['src/data/services.ts', 'src/i18n/ar-generic-services.ts', 'src/lib/seo-registry/taxonomy.ts'],
    en: {
      title: 'Car Battery Replacement Dubai | Testing & Fitment | DIGI-TEC',
      description: 'Book low-voltage car battery testing in Al Quoz, Dubai. DIGI-TEC checks starting or charging concerns and confirms battery fitment and supported registration.',
      sections: [
        {
          heading: 'Slow starting, repeated discharge or a charging warning',
          paragraphs: [
            'These symptoms call for different checks. Battery condition, terminal connections, starter demand and charging performance help establish where to investigate. If a new battery goes flat after parking, share how long it stood and any recent accessory work so the workshop can consider an unwanted electrical draw.',
            'For an agreed low-voltage replacement, confirm the battery technology, capacity and fitment, and whether the particular vehicle needs supported registration. A hybrid or electric vehicle may have a separate auxiliary battery. Share the exact warning so the workshop can identify that system and confirm assessment scope separately from traction-battery work.',
          ],
          links: [{ path: '/porsche/problems/taycan-12v-battery', label: 'How auxiliary-battery warnings can appear on a Taycan' }],
        },
      ],
    },
    ar: {
      title: 'فحص وتبديل بطارية السيارة في دبي | ديجي-تك',
      description: 'فحص بطارية السيارة منخفضة الجهد ونظام الشحن في القوز، دبي. نحدد نوع البطارية ومقاسها وإمكانية تسجيلها بحسب تجهيز السيارة.',
      sections: [
        {
          heading: 'السيارة تدور ببطء أو البطارية تفضى بعد الوقوف',
          paragraphs: [
            'يبدأ الفحص من حالة البطارية والأطراف ودائرة التشغيل والشحن. إذا تكرر التفريغ بعد تبديل البطارية، اذكر مدة الوقوف وأي أجهزة أُضيفت مؤخراً، فقد يلزم تتبع استهلاك كهربائي أثناء الوقوف.',
            'عند استبدال بطارية منخفضة الجهد، نؤكد النوع والسعة والمقاس ومتطلبات التسجيل المدعوم للسيارة المعنية. في السيارة الهجينة أو الكهربائية، أرسل نص التحذير لتحديد البطارية المساعدة أو منظومة الدفع التي تحتاج إلى تقييم مستقل.',
          ],
          links: [{ path: '/ar/services/auto-electrical-repair-dubai', label: 'تتبّع أسباب تفريغ البطارية المتكرر' }],
        },
      ],
    },
  },
  {
    id: 'soft-close-door-repair-dubai',
    batch: 'L3.5',
    componentIds: ['door-actuator', 'comfort-control-module', 'wiring-harness'],
    symptomIds: ['soft-close-not-working', 'door-not-closing', 'central-locking-malfunction'],
    evidence: ['src/data/services.ts', 'src/data/brandServices.ts', 'src/lib/seo-registry/taxonomy.ts'],
    en: {
      sections: [
        {
          heading: 'The door clicks, stops partway or shows an open-door warning',
          paragraphs: [
            'Tell us which door is affected and whether it still latches and locks. For an existing soft-close system, the latch, striker alignment, actuator, wiring and fitted comfort controls are possible inspection points. The warning can come from the latch or its sensed position as well as the pull-close mechanism.',
            'If a door cannot latch securely, arrange assistance before driving. For a retrofit enquiry, share the vehicle year and the doors you want assessed. Door structure, wiring and compatible parts are checked before an installation scope is offered.',
          ],
          links: [{ path: '/brands/rox-service-dubai/soft-close-door-installation', label: 'Dedicated ROX 01 door installation assessment' }],
        },
      ],
    },
    ar: {
      title: 'إصلاح الإغلاق الناعم للأبواب وفحص توافق التركيب في دبي | ديجي-تك',
      description: 'فحص تعطل الإغلاق الناعم للأبواب في القوز، دبي، وتقييم توافق التركيب حسب السيارة والمزلاج والأسلاك والقطع المتاحة.',
      sections: [
        {
          heading: 'الباب يطقطق أو يبقى تنبيه الباب مفتوحاً',
          paragraphs: [
            'اذكر أي باب يتأثر وهل يثبت المزلاج ويعمل القفل. في النظام الموجود، قد يشمل الفحص المزلاج ومحاذاة موضع تعشيقه ومحرك الإغلاق والأسلاك ووحدة الراحة بحسب التجهيز. ظهور التنبيه قد يكون مرتبطاً بالمزلاج أو قراءة وضعه أو آلية السحب.',
            'إذا تعذّر تثبيت الباب بإحكام، رتّب المساعدة قبل القيادة. ولتقييم التركيب، أرسل سنة السيارة والأبواب المطلوب فحصها حتى نحدد التوافق مع بنية الباب والأسلاك والقطع المتاحة.',
          ],
        },
      ],
    },
  },
  {
    id: 'mercedes-diagnostics-dubai',
    batch: 'L3.5',
    componentIds: ['engine-control-unit', 'network-gateway'],
    symptomIds: ['check-engine-light', 'wont-start', 'module-communication-error'],
    systemIds: ['mercedes-benz-xentry'],
    evidence: ['src/data/mercedesServices.ts', 'src/data/mercedesServiceContent.ts', 'src/lib/seo-registry/taxonomy.ts'],
    en: {
      sections: [
        {
          heading: 'Using XENTRY to narrow a Mercedes fault',
          paragraphs: [
            'Tell us whether the check-engine light appeared with rough running, the engine failed to start, or a control unit stopped communicating after other work. The Mercedes XENTRY investigation can use fault memory, available live data and supported tests on the fitted control units, alongside physical checks where the findings warrant them.',
            'Record the exact module and requested function if your enquiry is for coding, initialization or software work. Hardware version, authorization, required access and vehicle configuration are confirmed before an operation is agreed.',
          ],
          links: [{ path: '/mercedes/problems/wont-start', label: 'Identify the type of Mercedes no-start concern' }],
        },
      ],
    },
    ar: {
      sections: [
        {
          heading: 'كيف يوجّه XENTRY فحص عطل مرسيدس؟',
          paragraphs: [
            'اذكر هل ظهرت لمبة المحرك مع تقطيع، أو تعذّر التشغيل، أو توقفت وحدة عن الاتصال بعد عمل سابق. يشمل الفحص قراءة الأعطال والبيانات الحية المتاحة والاختبارات المدعومة للوحدات المركبة باستخدام XENTRY، مع فحص فعلي بحسب النتيجة.',
            'لطلب ترميز الإعدادات أو التهيئة أو البرمجة، حدد الوحدة والوظيفة المطلوبة. تُراجع نسخة الوحدة والتجهيز والصلاحيات قبل الاتفاق على الإجراء المناسب.',
          ],
          links: [{ path: '/ar/services/mercedes-electrical-repair-dubai', label: 'فحص التوصيلات والدوائر عند الاشتباه في عطل كهربائي' }],
        },
      ],
    },
  },
  {
    id: 'mercedes-electrical-repair-dubai',
    batch: 'L3.5',
    componentIds: ['wiring-harness', 'network-gateway', 'engine-control-unit', 'comfort-control-module'],
    symptomIds: ['battery-drain', 'intermittent-electrical-fault', 'module-communication-error', 'reverse-camera-not-working'],
    systemIds: ['mercedes-benz-xentry'],
    evidence: ['src/data/mercedesServices.ts', 'src/data/mercedesServiceScope.ts', 'src/lib/seo-registry/taxonomy.ts'],
    en: {
      sections: [
        {
          heading: 'Before agreeing to replace a Mercedes electrical module',
          paragraphs: [
            'Several symptoms starting at once can help identify a common circuit. Report whether the fault started after a battery change, water entry, a door repair or accessory installation. The harness, supply, grounds and communications help narrow the affected circuit, supported by XENTRY where the fitted equipment can be read.',
            'A camera that stops displaying and a screen that fails in every mode lead to different checks. Report which other functions still work. If a module is proposed after diagnosis, ask which part number, setup and repeat functional checks are included in the agreed scope.',
          ],
          links: [{ path: '/services/mercedes-battery-replacement-dubai', label: 'Mercedes low-voltage battery and fitment assessment' }],
        },
      ],
    },
    ar: {
      sections: [
        {
          heading: 'فحص الدائرة قبل استبدال وحدة كهربائية في مرسيدس',
          paragraphs: [
            'ظهور عدة أعطال في الوقت نفسه يساعد في تتبّع دائرة مشتركة. اذكر إذا بدأت المشكلة بعد تغيير البطارية، أو دخول ماء، أو إصلاح باب، أو إضافة جهاز. تُراجع ضفيرة الأسلاك والتغذية والأرضي والاتصال، وتُستخدم وظائف XENTRY المدعومة بحسب التجهيز.',
            'عند اختفاء صورة الكاميرا الخلفية، اذكر هل تعمل الشاشة في الوظائف الأخرى. إذا أوصت المعاينة باستبدال وحدة، اسأل عن رقم القطعة وأي تهيئة مطلوبة والاختبارات المقررة بعد العمل.',
          ],
          links: [{ path: '/ar/services/mercedes-battery-replacement-dubai', label: 'فحص بطارية مرسيدس والتوافق قبل الاستبدال' }],
        },
      ],
    },
  },
  {
    id: 'mercedes-ac-repair-dubai',
    batch: 'L3.5',
    componentIds: ['ac-compressor', 'blower-motor', 'blend-door-actuator'],
    symptomIds: ['ac-not-cooling', 'weak-airflow', 'ac-noise'],
    evidence: ['src/data/mercedesServices.ts', 'src/data/mercedesArabicServiceContent.ts', 'src/data/mercedesServiceScope.ts', 'src/lib/seo-registry/taxonomy.ts'],
    en: {
      sections: [
        {
          heading: 'When one side cools and the other stays warm',
          paragraphs: [
            'Tell us whether the driver and passenger vents differ, the rear cabin stays warm, or the issue changes with fan speed. A temperature difference across zones may lead to flap-actuator, sensor or refrigerant performance checks. Weak airflow can also require a separate blower or cabin-filter assessment.',
            'For recurring cooling loss, mention when refrigerant was last added and how long the improvement lasted. The compressor type, refrigerant specification and any electrical or high-voltage service requirements are confirmed for the exact Mercedes before compatible work is agreed.',
          ],
          links: [{ path: '/mercedes/problems/ac-not-cooling', label: 'Read the Mercedes AC not cooling guide' }],
        },
      ],
    },
    ar: {
      sections: [
        {
          heading: 'عندما يبرّد مكيف مرسيدس جهة دون الأخرى',
          paragraphs: [
            'اذكر هل تختلف حرارة فتحات السائق والراكب، أو يبقى الجزء الخلفي دافئاً، أو تتبدل المشكلة مع سرعة المروحة. فرق الحرارة بين المناطق قد يوجّه الفحص إلى مشغّل بوابة الخلط أو الحساسات أو أداء دائرة التبريد. ضعف تدفق الهواء قد يتطلب فحص المروحة أو فلتر المقصورة.',
            'إذا عاد ضعف التبريد بعد تعبئة الغاز، اذكر تاريخ التعبئة ومدة التحسن. تُحدَّد مواصفة الغاز ونوع الكمبروسر وأي متطلبات كهربائية أو جهد عالٍ بحسب تجهيز سيارة مرسيدس قبل الاتفاق على العمل.',
          ],
          links: [{ path: '/ar/blog/car-ac-repair-dubai', label: 'دليل ضعف التبريد وفحص مكيف السيارة' }],
        },
      ],
    },
  },
  {
    id: 'mercedes-battery-replacement-dubai',
    batch: 'L3.5',
    componentIds: ['low-voltage-battery', 'alternator'],
    symptomIds: ['battery-drain', 'battery-warning', 'wont-start'],
    evidence: ['src/data/mercedesServices.ts', 'src/data/mercedesArabicServiceContent.ts', 'src/data/mercedesServiceScope.ts', 'src/lib/seo-registry/taxonomy.ts'],
    en: {
      sections: [
        {
          heading: 'Which Mercedes battery does the message refer to?',
          paragraphs: [
            'Bring the exact instrument message together with the Mercedes model and year. A starting-battery issue, auxiliary-supply warning and 48V message are different assessment requests. A battery that discharges repeatedly after parking can also warrant charging, connection or parked-current checks.',
            'For a confirmed low-voltage replacement, the estimate should identify the battery specification, fitment and any supported registration. A 48V or traction-system warning needs a separately confirmed inspection scope based on the fitted system.',
          ],
          links: [{ path: '/mercedes/problems/battery-warning', label: 'Understand Mercedes battery and charging warning messages' }],
        },
      ],
    },
    ar: {
      sections: [
        {
          heading: 'أي بطارية يقصدها تحذير مرسيدس؟',
          paragraphs: [
            'أرسل نص التحذير مع طراز مرسيدس وسنة الصنع. يختلف طلب فحص بطارية التشغيل عن تنبيه التغذية المساعدة أو منظومة 48 فولت. التفريغ المتكرر أثناء الوقوف قد يتطلب فحص الشحن والتوصيلات أو تتبّع الاستهلاك الكهربائي.',
            'عند تأكيد تبديل بطارية منخفضة الجهد، يوضّح العرض مواصفة البطارية وتركيبها وأي تسجيل مدعوم. يُحدد نطاق مستقل لتنبيه 48 فولت أو منظومة بطارية الدفع بحسب التجهيز.',
          ],
          links: [{ path: '/ar/services/mercedes-diagnostics-dubai', label: 'فحص رسائل التحذير في مرسيدس' }],
        },
      ],
    },
  },
  {
    id: 'car-body-repair-dubai',
    batch: 'L3.7',
    componentIds: ['body-panel'],
    evidence: ['src/data/services.ts', 'src/i18n/ar-generic-services.ts', 'src/lib/seo-registry/taxonomy.ts'],
    en: {
      title: 'Car Body Repair Dubai | Dents, Bumpers & Paint | DIGI-TEC',
      description: 'Request an Al Quoz bodywork assessment for dents, scratches, bumpers or minor collision damage. DIGI-TEC confirms repair method and paint scope after inspection.',
      sections: [
        {
          heading: 'Deciding whether a panel needs dent repair, paint or replacement',
          paragraphs: [
            'A shallow dent with intact paint may be suitable for paintless dent repair after checking access and panel material. A crease through a body line, a cracked bumper or paint missing down to the panel can need a different repair method or refinishing. Photos help describe the damage; the vehicle inspection establishes panel condition and practical options.',
            'After a minor impact, tell us if the panel gap changed, a light stopped working or a parking sensor started warning. Mounting points, nearby parts, previous paintwork and the finish you want can affect the scope. Ask which work and checks are included in the estimate.',
          ],
          links: [{ path: '/services/mercedes-body-repair-dubai', label: 'Mercedes body and paintwork assessment' }],
        },
      ],
    },
    ar: {
      title: 'إصلاح هيكل السيارة في دبي | الانبعاجات والصدام والدهان | ديجي-تك',
      description: 'معاينة أضرار الهيكل والانبعاجات والخدوش والصدامات في القوز، دبي. يُحدد أسلوب الإصلاح ونطاق الدهان بعد فحص السيارة.',
      sections: [
        {
          heading: 'كيف نحدد إصلاح الانبعاج أو الدهان أو تبديل اللوح؟',
          paragraphs: [
            'قد يناسب الإصلاح دون دهان انبعاجاً سطحياً بقي طلاؤه سليماً، بحسب مادة اللوح وإمكانية الوصول إليه. طيّة على خط الهيكل أو تشقّق صدام أو فقدان طبقة الطلاء قد يتطلب أسلوباً مختلفاً. الصور تساعد في وصف الضرر، وتحدد المعاينة حالة اللوح وخيارات العمل.',
            'بعد صدمة خفيفة، اذكر أي فرق في الفواصل بين الألواح أو تعطّل مصباح أو تنبيه من حساسات الركن. تؤثر نقاط التثبيت والقطع القريبة والدهان السابق والتشطيب المطلوب في نطاق العرض.',
          ],
          links: [{ path: '/ar/services/mercedes-body-repair-dubai', label: 'معاينة هيكل وطلاء مرسيدس' }],
        },
      ],
    },
  },
  {
    id: 'mercedes-body-repair-dubai',
    batch: 'L3.7',
    componentIds: ['body-panel', 'reverse-camera', 'wiring-harness'],
    evidence: ['src/data/mercedesServices.ts', 'src/data/mercedesServiceScope.ts', 'src/lib/seo-registry/taxonomy.ts'],
    en: {
      sections: [
        {
          heading: 'What to show us after a bumper or panel impact',
          paragraphs: [
            'Show an overall photo of the affected side and a close view of the damaged part, edge or panel gap. Mention earlier paintwork and any new parking-sensor, camera or lighting warning. These details help plan a Mercedes bodywork inspection and identify fitted equipment that may need separate testing.',
            'Review the estimate for the affected panel or trim, preparation, finish, part compatibility and any supported functional checks after the work. Ask when a repaired finish can be assessed for paint protection if you plan to add film or coating later.',
          ],
          links: [{ path: '/blog/ceramic-coating-vs-ppf-dubai', label: 'Compare paint protection options after finish assessment' }],
        },
      ],
    },
    ar: {
      sections: [
        {
          heading: 'ما الذي يفيد المعاينة بعد صدمة في الصدام أو الهيكل؟',
          paragraphs: [
            'أرسل صورة عامة للجهة المتضررة وأخرى قريبة للقطعة أو الحافة أو الفراغ بين الألواح. اذكر أي دهان سابق وأي تنبيه ظهر في حساسات الركن أو الكاميرا أو الإضاءة. تساعدنا هذه التفاصيل في ترتيب معاينة مرسيدس وتحديد التجهيزات التي قد تحتاج فحصاً مستقلاً.',
            'راجع في العرض اللوح أو قطعة الزينة المتأثرة والتحضير والتشطيب وتوافق القطع والاختبارات المدعومة بعد العمل. إذا كنت تفكر في فيلم حماية أو سيراميك، اسأل متى يمكن تقييم السطح بعد الإصلاح.',
          ],
          links: [{ path: '/ar/blog/ceramic-coating-vs-ppf-dubai', label: 'مقارنة خيارات حماية الطلاء بعد المعاينة' }],
        },
      ],
    },
  },
  {
    id: 'paint-protection-dubai',
    batch: 'L3.7',
    evidence: ['src/data/paintProtectionContent.ts', 'src/i18n/ar-protection-services.ts'],
    en: {
      sections: [
        {
          heading: 'Choose paint care by the result you want',
          paragraphs: [
            'If the priority is a physical barrier on the bonnet or bumper, start by discussing which panels to cover with film. If the priority is easier cleaning, ask about ceramic coating on suitable prepared surfaces. If existing swirls or dullness are the concern, ask what paint correction can safely improve before selecting protection.',
            'Bring details of any prior paint repair, film or coating. Share whether the finish is gloss, satin or matte and whether you want to preserve that appearance. The paint condition, preparation and exact surfaces belong in the quotation.',
          ],
          links: [
            { path: '/services/paint-protection-film', label: 'Review PPF panel coverage options' },
            { path: '/services/ceramic-coating', label: 'Review ceramic coating preparation and care' },
          ],
        },
      ],
    },
    ar: {
      sections: [
        {
          heading: 'اختيار حماية الطلاء حسب النتيجة المطلوبة',
          paragraphs: [
            'لحاجز مادي على الكبوت أو الصدام، حدد الألواح التي تريد تغطيتها بفيلم PPF. ولتسهيل التنظيف، ناقش طلاء السيراميك للأسطح المتوافقة بعد التحضير. إذا كانت المشكلة آثار غسيل دائرية أو بهتاناً، اسأل عما يمكن تحسينه بتصحيح الطلاء قبل اختيار الحماية.',
            'اذكر أي دهان سابق أو فيلم أو طلاء سيراميك موجود، وهل التشطيب لامع أو شبه مطفي أو مطفي. حالة الطلاء والتحضير والأسطح المشمولة تُحدد في عرض العمل.',
          ],
          links: [
            { path: '/ar/services/paint-protection-film', label: 'خيارات تغطية الألواح بفيلم PPF' },
            { path: '/ar/services/ceramic-coating', label: 'تحضير السطح والعناية بطلاء السيراميك' },
          ],
        },
      ],
    },
  },
  {
    id: 'paint-protection-film',
    batch: 'L3.7',
    evidence: ['src/data/ppfContent.ts', 'src/i18n/ar-protection-services.ts'],
    en: {
      sections: [
        {
          heading: 'What a paint protection film quote should include',
          paragraphs: [
            'List the panels you want protected and mention chips, repainting or existing film before asking for a quote. Agree the film product and finish, exact panel coverage, edge treatment and preparation for the vehicle. If you want a matte appearance or want to preserve an existing matte finish, ask to review a compatible product sample first.',
            'If film is already installed and an edge lifts or a mark appears, share the product if known, installation date and clear photos. Assessment can help distinguish surface contamination, adhesion and physical damage before any work is agreed.',
          ],
          links: [{ path: '/services/car-body-repair-dubai', label: 'Assess deeper paint or panel damage before film fitting' }],
        },
      ],
    },
    ar: {
      sections: [
        {
          heading: 'ماذا يشمل عرض تركيب فيلم حماية الطلاء؟',
          paragraphs: [
            'حدد الألواح المطلوبة واذكر أي آثار حصى أو دهان سابق أو فيلم موجود. راجع نوع الفيلم والتشطيب وحدود التغطية والتحضير وطريقة التعامل مع الحواف. إذا أردت مظهراً مطفياً أو الحفاظ على تشطيب مطفي موجود، اطلب معاينة عينة ملائمة قبل الاختيار.',
            'إذا ارتفعت حافة الفيلم الموجود أو ظهرت علامة عليه، أرسل صوراً واضحة واذكر تاريخ التركيب ونوع المنتج إن كان معروفاً. تساعد المعاينة في التمييز بين تلوث السطح ومشكلة الالتصاق والضرر المادي قبل تحديد العمل.',
          ],
          links: [{ path: '/ar/services/car-body-repair-dubai', label: 'معاينة أضرار الطلاء أو الألواح قبل تركيب الفيلم' }],
        },
      ],
    },
  },
  {
    id: 'ceramic-coating',
    batch: 'L3.7',
    evidence: ['src/data/ceramicCoatingContent.ts', 'src/i18n/ar-protection-services.ts'],
    en: {
      sections: [
        {
          heading: 'What the ceramic coating quote and handover should cover',
          paragraphs: [
            'Ask which surfaces are included and whether the assessment calls for decontamination or paint correction before coating. Existing film, an older coating or refinished paint can influence compatibility and preparation. Agree separately whether wheels, glass or trim are included.',
            'At handover, ask for product-specific curing and first-wash instructions and how to care for the coated surfaces. Water beading can change with contamination and washing; the product and finish should be checked before agreeing a treatment for spots, loss of beading or visible marks.',
          ],
          links: [{ path: '/services/car-polishing-dubai', label: 'Assess existing swirls and marks before coating' }],
        },
      ],
    },
    ar: {
      sections: [
        {
          heading: 'ما الذي يوضّحه عرض السيراميك عند التسليم؟',
          paragraphs: [
            'اسأل عن الأسطح المشمولة وهل يلزم تنظيف التلوث الملتصق أو تصحيح الطلاء قبل وضع السيراميك. الفيلم أو الطلاء السابق أو الألواح المعاد دهانها قد تؤثر في التوافق والتحضير. تؤكَّد تغطية الجنوط أو الزجاج أو الزينة ضمن العرض عند الاتفاق عليها.',
            'عند الاستلام اطلب تعليمات التصلّب وأول غسلة والعناية حسب المنتج. قد يتغير تجمّع قطرات الماء مع التلوث وطريقة الغسل، لذا يُراجع المنتج وحالة السطح قبل اقتراح معالجة للبقع أو العلامات أو ضعف طرد الماء.',
          ],
          links: [{ path: '/ar/services/paint-protection-dubai', label: 'اختيار التحضير والحماية حسب حالة الطلاء' }],
        },
      ],
    },
  },
  {
    id: 'car-polishing-dubai',
    batch: 'L3.7',
    evidence: ['src/data/paintCorrectionContent.ts', 'src/pages/PaintCorrectionPage.tsx'],
    en: {
      sections: [
        {
          heading: 'Describe the finish you want before choosing a polishing step',
          paragraphs: [
            'Tell us whether your priority is sharper reflections, reducing swirls on a dark panel or improving one visible scratch. A close photo and an angled view can help plan an assessment. Earlier repainting or correction, the depth of the mark and whether the panel is gloss, satin or matte influence a suitable approach.',
            'Ask which areas are included, what improvement is realistic and which marks are better left alone or assessed for separate refinishing. If you want film or coating afterward, agree the preparation and timing for that product with the workshop.',
          ],
          links: [{ path: '/services/paint-protection-dubai', label: 'Decide whether the corrected finish needs film or coating' }],
        },
      ],
    },
  },
  {
    id: 'soft-close-door-installation',
    batch: 'L3.8',
    componentIds: ['door-actuator', 'wiring-harness'],
    symptomIds: ['soft-close-not-working', 'door-not-closing'],
    evidence: ['src/data/brandServices.ts', 'src/pages/BrandServicePage.tsx', 'src/lib/seo-registry/taxonomy.ts'],
    en: {
      sections: [
        {
          heading: 'What to share for ROX 01 soft-close fitment',
          paragraphs: [
            'Share the ROX 01 model year, the doors you want assessed and whether soft-close hardware is already fitted. An installation enquiry starts with checking door structure, latch, actuator and wiring compatibility. If an existing door stops pulling closed, describe whether it still latches and what noises or warnings appear.',
            'The estimate identifies the doors, compatible parts and checks agreed for the vehicle, including latching and locking. Arrange assistance before driving if a door cannot close securely.',
          ],
          links: [{ path: '/services/soft-close-door-repair-dubai', label: 'Inspect a fault in an existing soft-close door' }],
        },
      ],
    },
    ar: {
      sections: [
        {
          heading: 'ما المعلومات المطلوبة لتقييم تركيب الإغلاق الناعم لروكس 01؟',
          paragraphs: [
            'أرسل سنة صنع روكس 01 وحدد الأبواب المطلوبة وهل يوجد نظام إغلاق ناعم مركّب حالياً. يبدأ طلب التركيب بتقييم بنية الباب والمزلاج ومحرك الإغلاق والأسلاك. إذا توقف باب مجهّز عن السحب عند الإغلاق، اذكر هل يثبت المزلاج وما الصوت أو التحذير الذي يظهر.',
            'يوضح العرض الأبواب والقطع الملائمة والاختبارات المتفق عليها، بما فيها تثبيت المزلاج والقفل. إذا تعذّر إغلاق الباب بإحكام، رتّب المساعدة قبل القيادة.',
          ],
          links: [{ path: '/ar/services/soft-close-door-repair-dubai', label: 'فحص عطل نظام إغلاق ناعم مركّب حالياً' }],
        },
      ],
    },
  },
];
