import type { ServiceOptimization } from './types';

const mercedesHistory = 'https://media.mercedes-benz.com/en/article/d46489b8-a8a4-4fae-8c4d-318acead836e';
const porschePdk = 'https://www.porsche.com/stories/innovation/what-is-pdk/';
const electronicsEvidence = 'src/data/electronicsServices.ts';
const genericEvidence = 'src/data/services.ts';
const mercedesEvidence = 'src/data/mercedesServices.ts';

export const infotainmentDrivetrain: readonly ServiceOptimization[] = [
  {
    id: 'head-unit-repair-dubai',
    batch: 'L3.1',
    en: {
      title: 'Car Head Unit & Infotainment Repair Dubai | DIGI-TEC',
      description: 'Black screen, no sound or a restarting head unit? DIGI-TEC checks the fitted infotainment system in Al Quoz, Dubai, including supported COMAND and MBUX units.',
      sections: [
        {
          heading: 'What still works when the screen or sound fails?',
          paragraphs: [
            'If radio audio works but Bluetooth calls or music fail, note which phone and which function are affected. If all sources are silent, tell us whether the display and steering-wheel controls still respond. Those details help separate a connectivity fault from a possible amplifier, speaker or supply fault.',
            'A display that freezes on the same menu is a different clue from a unit that restarts or never lights up. A missing camera image only in reverse can point toward the camera or its signal path. Note which symptom appears first and whether it began after a battery change or retrofit.',
          ],
        },
        {
          heading: 'Identify the infotainment system before choosing parts',
          paragraphs: [
            'For a Mercedes enquiry, include the model year and whether the system is COMAND or MBUX if you know it. BMW iDrive and Audi MMI identify different infotainment families. Once the workshop identifies the fitted hardware, the diagnostic findings determine the work it can offer.',
          ],
          links: [
            { path: '/brands/bmw-service-dubai/electrical-repair', label: 'BMW electronics and iDrive assessment' },
            { path: '/brands/audi-service-dubai/electrical-repair', label: 'Audi electronics and MMI assessment' },
          ],
        },
      ],
    },
    componentIds: ['head-unit', 'infotainment-display', 'audio-amplifier', 'vehicle-speaker', 'reverse-camera'],
    symptomIds: ['screen-black', 'screen-freezing', 'screen-restarting', 'no-audio', 'bluetooth-not-connecting', 'reverse-camera-not-working'],
    systemIds: ['mercedes-benz-comand', 'mercedes-benz-mbux', 'bmw-idrive', 'audi-mmi'],
    evidence: [electronicsEvidence, mercedesHistory, 'https://media.mercedes-benz.com/en/article/575c2af4-af10-4a23-8718-e65aa9e9914f', 'docs/seo/L2/07-manufacturer-system-register.csv'],
  },
  {
    id: 'cadillac-cue-screen-repair-dubai',
    batch: 'L3.1',
    en: {
      description: 'Cadillac CUE screen repair and replacement in Al Quoz, Dubai. Share your SRX or XTS model year and touch or display symptoms so we can check the fitted unit.',
      sections: [
        {
          heading: 'Cadillac SRX and XTS touchscreen replacement enquiries',
          paragraphs: [
            'For an SRX or XTS with CUE, take a photo of the fitted screen while parked. Tell us whether touch fails in the same area every time, affects the whole screen or comes and goes. Include the model year and any earlier screen replacement so the workshop can identify the display and touch layer fitted to your car.',
            'If the image stays visible and physical buttons respond, an inspection can focus on the touch input. A screen that restarts or stops responding to multiple controls can need separate checks of the CUE unit and connections. Confirm the compatible part and any required setup after diagnosis.',
          ],
        },
      ],
    },
    componentIds: ['touchscreen-digitizer', 'infotainment-display', 'head-unit'],
    symptomIds: ['touchscreen-not-responding', 'screen-black', 'screen-restarting'],
    systemIds: ['cadillac-cue'],
    evidence: [electronicsEvidence, 'docs/seo/L2/07-manufacturer-system-register.csv', 'https://www.cadillac.com/support/vehicle/manuals-and-guides'],
  },
  {
    id: 'mercedes-audio-upgrade-dubai',
    batch: 'L3.1',
    en: {
      description: 'Plan a Mercedes stereo upgrade in Al Quoz, Dubai. We review the speakers, amplifier and controls already fitted to your C-Class, E-Class or S-Class.',
      sections: [
        {
          heading: 'Plan a C-Class, E-Class or S-Class audio upgrade',
          paragraphs: [
            'Compare the sound you want to improve across the inputs you normally use. If radio voices are clear but calls sound muffled, mention that when you enquire. If a door speaker cuts out across all sources, a fault check can help define the scope before you choose upgrade parts.',
            'Tell us whether you use hands-free calling, steering-wheel volume controls or audible parking alerts. The factory head unit and amplifier can route these functions differently by equipment package. Review which functions the proposed speaker or amplifier changes will retain before approving installation.',
          ],
          links: [{ path: '/blog/mercedes-c-class-service-dubai-guide', label: 'Mercedes C-Class model and equipment guide' }],
        },
      ],
    },
    componentIds: ['head-unit', 'audio-amplifier', 'vehicle-speaker'],
    symptomIds: ['no-audio'],
    evidence: [electronicsEvidence, 'docs/seo/L2/12-workshop-capability-validation.csv'],
  },
  {
    id: 'transmission-repair-dubai',
    batch: 'L3.2',
    en: {
      sections: [
        {
          heading: 'Gearbox jerking, slipping or delayed engagement',
          paragraphs: [
            'Tell us whether the jolt happens when selecting Drive or Reverse, during a shift or when pulling away. If engine revs rise while the vehicle barely accelerates, mention that separately. Noise, a fluid leak or a gearbox warning gives the inspection another clue. A symptom alone cannot identify the failed part.',
            'The gearbox code determines whether a torque converter, valve body, clutch pack or mechatronics may be involved. A compatible scan can check transmission control unit data, alongside fluid and mechanical checks where appropriate. Scheduled fluid service and repair of a confirmed fault require different decisions.',
          ],
          links: [
            { path: '/mercedes/problems/gearbox-jerking', label: 'Mercedes gearbox jerking guide' },
            { path: '/porsche/problems/pdk-jerking', label: 'Porsche PDK jerking guide' },
          ],
        },
        {
          heading: 'Identify the transmission fitted to your vehicle',
          paragraphs: [
            'Audi S tronic, Volkswagen DSG and Porsche PDK are dual-clutch examples. Selected BMW models use ZF 8HP torque-converter units. CVT, manual and electric drive units follow different test and service paths. Model and badge alone cannot identify the correct procedure or confirm that an internal repair is available.',
          ],
          links: [
            { path: '/brands/bmw-service-dubai/transmission-repair', label: 'BMW gearbox inspection' },
            { path: '/brands/audi-service-dubai/transmission-repair', label: 'Audi transmission inspection' },
          ],
        },
      ],
    },
    ar: {
      title: 'تصليح قير السيارات وناقل الحركة في دبي | ديجي-تك',
      description: 'نتعة في القير، أو انزلاق، أو تأخر في التعشيق؟ يحدد ديجي-تك في القوز بدبي نوع ناقل الحركة ويفحص العطل قبل اقتراح الصيانة أو الإصلاح.',
      sections: [
        {
          heading: 'نتعة القير أو تأخر التعشيق',
          paragraphs: [
            'اذكر إذا ظهرت النتعة عند اختيار وضع القيادة أو الرجوع، أو عند تبديل سرعة معيّنة. وإذا ارتفعت دورات المحرك من دون أن تزيد سرعة السيارة بشكل طبيعي، أو ظهرت لمبة القير، صف ما لاحظته ومتى بدأ. هذه التفاصيل تفيد في الفحص ولا تحدد القطعة المعطلة وحدها.',
            'يحدد رمز القير ما إذا كان الفحص يتعلق بمحوّل العزم أو بلوف القير أو مجموعة الكلتش أو الميكاترونيك. تُراجع بيانات وحدة تحكم القير عندما يدعمها النظام. تغيير الزيت الدوري يختلف عن إصلاح عطل تؤكده نتائج الفحص.',
          ],
        },
        {
          heading: 'لماذا نحتاج نوع القير المركّب؟',
          paragraphs: [
            'من أمثلة نواقل الحركة ثنائية الكلتش S tronic في أودي وDSG في فولكس واجن وPDK في بورشه. تحمل بعض سيارات بي إم دبليو ناقل ZF 8HP بمحّول عزم. لكل من القير اليدوي وCVT ووحدات الدفع الكهربائية فحص مختلف، وقد يختلف التجهيز بين سيارتين من الطراز نفسه.',
          ],
          links: [
            { path: '/ar/brands/bmw-service-dubai/transmission-repair', label: 'فحص قير بي إم دبليو' },
            { path: '/ar/brands/audi-service-dubai/transmission-repair', label: 'فحص ناقل الحركة في أودي' },
          ],
        },
      ],
    },
    componentIds: ['transmission-control-unit', 'transmission-valve-body', 'transmission-mechatronics', 'torque-converter', 'clutch-pack'],
    symptomIds: ['gearbox-jerking', 'transmission-slipping', 'delayed-shifts', 'gear-not-engaging', 'gearbox-noise', 'transmission-warning'],
    systemIds: ['audi-s-tronic', 'volkswagen-dsg', 'porsche-pdk', 'bmw-zf-8hp'],
    evidence: [genericEvidence, porschePdk, 'https://www.volkswagen-newsroom.com/en/the-new-polo-gti-driving-presentation-2512/key-technologies-explained-in-brief-2570', 'docs/seo/L2/07-manufacturer-system-register.csv'],
  },
  {
    id: 'mercedes-transmission-repair-dubai',
    batch: 'L3.2',
    en: {
      title: 'Mercedes Transmission Repair Dubai | 7G & 9G-TRONIC | DIGI-TEC',
      description: 'Mercedes gearbox inspection in Al Quoz, Dubai. Harsh shifts, slipping and warnings are checked on the fitted 7G-TRONIC, 9G-TRONIC or AMG transmission.',
      sections: [
        {
          heading: '7G-TRONIC, 9G-TRONIC and AMG SPEEDSHIFT fitment',
          paragraphs: [
            'A valve body or torque-converter check must match the fitted unit. Some AMG SPEEDSHIFT MCT applications use a wet start-off clutch in place of a torque converter, and an AMG dual-clutch application follows a different diagnostic path again. A Mercedes transmission name alone does not select the fluid or service procedure.',
            'For a harsh shift or delayed engagement, tell us the exact warning, the gears involved and whether it happens when the gearbox is cold or warm. The VIN, transmission code and inspection define the available diagnostic functions. A rebuild, programming or adaptation work requires a separate fitment and scope check before it is agreed.',
          ],
          links: [{ path: '/mercedes/problems/transmission-slipping', label: 'Mercedes transmission slipping guide' }],
        },
      ],
    },
    ar: {
      title: 'تصليح قير مرسيدس 7G و9G-TRONIC في دبي | ديجي-تك',
      description: 'فحص قير مرسيدس في القوز بدبي عند النتعة أو الانزلاق أو ظهور تحذير. نحدد ناقل الحركة المركّب قبل اقتراح الخدمة أو الإصلاح.',
      sections: [
        {
          heading: 'الفرق بين قير 7G و9G وناقل AMG SPEEDSHIFT',
          paragraphs: [
            'يرتبط فحص بلوف القير أو محوّل العزم بالناقل المركّب. تستخدم بعض تطبيقات AMG SPEEDSHIFT MCT كلتش بدء حركة رطباً بدلاً من محوّل العزم، بينما يتبع الناقل ثنائي الكلتش مسار فحص مختلفاً. نحدد مواصفة الزيت والإجراء من رمز القير وبيانات السيارة.',
            'عند قساوة التبديل أو تأخر التعشيق، أرسل نص التحذير واذكر السرعات التي يظهر فيها العطل وهل يحدث والقير بارد أو بعد أن يسخن. يتأكد الفني من التشخيص المناسب، وتُراجع أي حاجة إلى توضيب أو برمجة أو تعلّم القير بشكل منفصل قبل الاتفاق على العمل.',
          ],
        },
      ],
    },
    componentIds: ['transmission-valve-body', 'torque-converter', 'clutch-pack'],
    symptomIds: ['gearbox-jerking', 'transmission-slipping', 'delayed-shifts', 'transmission-warning'],
    systemIds: ['mercedes-benz-7g-tronic', 'mercedes-benz-9g-tronic', 'mercedes-benz-amg-speedshift-mct'],
    evidence: [mercedesEvidence, 'https://media.mercedes-benz.com/en/article/d13797ee-949a-4112-8ba6-4496e81a9e3d', 'docs/seo/L2/07-manufacturer-system-register.csv'],
  },
  {
    id: 'brake-repair-dubai',
    batch: 'L3.3',
    en: {
      description: 'Brake inspection and repair in Al Quoz, Dubai. DIGI-TEC checks pad and disc wear, braking vibration, ABS warnings and faults with the fitted parking brake.',
      sections: [
        {
          heading: 'Handbrake and electronic parking-brake faults',
          paragraphs: [
            'Report whether the parking brake fails to hold, will not release or displays an EPB warning. A mechanical handbrake can involve a cable or linkage. A button-operated system may involve its actuator, supply or controls. The fitted design determines if adjustment, a compatible electronic test or a different check is appropriate.',
            'A vibration during braking can call for measured disc and pad checks, while an ABS warning may follow a different test path involving a wheel-speed sensor or the ABS module. A soft pedal or fluid loss needs prompt assessment. Do not drive when braking or secure parking is compromised.',
          ],
          links: [{ path: '/brands/porsche-service-dubai/brake-repair', label: 'Porsche brake package assessment' }],
        },
      ],
    },
    ar: {
      description: 'فحص وتصليح فرامل السيارة في القوز بدبي. نفحص تآكل الفحمات والأقراص ورجة الفرملة ولمبة ABS وأعطال فرامل اليد حسب تجهيز السيارة.',
      sections: [
        {
          heading: 'فرامل اليد ما تمسك أو لا تتحرر',
          paragraphs: [
            'أخبرنا إذا كان الهاند بريك ما يمسك السيارة أو لا يتحرر أو تظهر رسالة EPB. في النظام الميكانيكي قد يتعلق العطل بالكيبل أو الوصلات. وفي فرامل التوقف الإلكترونية قد يحتاج المشغّل أو مصدر الكهرباء أو وحدة التحكم إلى فحص يناسب التجهيز.',
            'الرجة عند الفرملة قد تستدعي قياس حالة الأقراص وفحص الفحمات. أما لمبة ABS فقد تقود إلى فحص حساس سرعة العجلة أو وحدة ABS وفق نتائج التشخيص. تستدعي الدعسة الطرية أو نقص سائل الفرامل فحصاً عاجلاً. لا تقد السيارة إذا لم تتمكن من الفرملة أو تثبيت السيارة بأمان.',
          ],
          links: [{ path: '/ar/brands/porsche-service-dubai/brake-repair', label: 'فحص فرامل بورشه حسب تجهيزها' }],
        },
      ],
    },
    componentIds: ['brake-pad', 'brake-disc', 'abs-module', 'wheel-speed-sensor', 'parking-brake-cable', 'epb-actuator'],
    symptomIds: ['brake-vibration', 'soft-brake-pedal', 'abs-warning', 'handbrake-not-working', 'parking-brake-malfunction'],
    evidence: [genericEvidence, 'docs/seo/L2/06-master-component-register.csv', 'docs/seo/L2/08-master-symptom-register.csv'],
  },
  {
    id: 'mercedes-brake-repair-dubai',
    batch: 'L3.3',
    en: {
      title: 'Mercedes Brake Repair Dubai | Pads, Discs & EPB | DIGI-TEC',
      description: 'Mercedes brake inspection and repair in Al Quoz, Dubai. Check pads, discs and parking-brake warnings against the fitted brake package, including AMG where applicable.',
      sections: [
        {
          heading: 'Mercedes brake warnings and fitted brake packages',
          paragraphs: [
            'A parking-brake message, an ABS warning and a brake-pad wear notice point to different checks. For a Mercedes with electronic parking brakes, confirm the fitted actuator and compatible service functions before agreeing on work. Older vehicles with Sensotronic Brake Control (SBC) have distinct procedures. An electronic parking-brake enquiry does not identify SBC fitment.',
            'For an AMG with carbon-ceramic brakes, specification and condition determine how the pads and discs are measured. Share the warning and brake history with the model year. The workshop can confirm the fitted package and whether further diagnostic or brake work can be proposed.',
          ],
          links: [{ path: '/services/brake-repair-dubai', label: 'Brake symptoms and parking-brake inspection' }],
        },
      ],
    },
    ar: {
      description: 'فحص فرامل مرسيدس في القوز بدبي عند تآكل الفحمات أو الأقراص أو ظهور تحذير فرامل اليد. نحدد نظام الفرامل المركّب، بما فيه تجهيزات AMG عند توفرها.',
      sections: [
        {
          heading: 'تحذيرات الفرامل في مرسيدس وتجهيزات AMG',
          paragraphs: [
            'تحذير فرامل اليد ولمبة ABS وتنبيه تآكل الفحمات تستدعي فحوصاً مختلفة. إذا كانت السيارة مزودة بفرامل توقف إلكترونية، نحدد المشغّل ووظائف الفحص التي يدعمها قبل الاتفاق على العمل. أما نظام SBC في بعض سيارات مرسيدس الأقدم فله إجراءات منفصلة.',
            'تختلف طريقة تقييم فحمات وأقراص AMG الكربون سيراميك عن بعض التجهيزات الأخرى. شارك سنة الطراز ونص التحذير وسجل الفرامل حتى تحدد الورشة نوع التجهيز ونطاق الفحص والإصلاح المقترح.',
          ],
          links: [{ path: '/ar/services/brake-repair-dubai', label: 'أعراض الفرامل وفحص فرامل اليد' }],
        },
      ],
    },
    componentIds: ['brake-pad', 'brake-disc', 'epb-actuator'],
    symptomIds: ['abs-warning', 'parking-brake-malfunction'],
    evidence: [mercedesEvidence, 'docs/seo/L2/06-master-component-register.csv', 'docs/seo/L2/12-workshop-capability-validation.csv'],
  },
  {
    id: 'suspension-repair-dubai',
    batch: 'L3.3',
    en: {
      sections: [
        {
          heading: 'Does the car sit low, knock over bumps or ride harshly?',
          paragraphs: [
            'If one corner sits low after parking, note how long the car was parked and whether it rises after startup. On a fitted air-suspension system, a leak at an air spring, a valve block issue or a height-sensor fault can change ride height. Compressor noise is one clue, so check findings should guide any compressor recommendation.',
            'With normal ride height, knocking over a bump or persistent bouncing may call for a different inspection of the dampers, control arms, bushes or joints. Some Range Rover and Porsche variants have air suspension. The exact chassis and installed equipment determine the applicable checks.',
          ],
          links: [
            { path: '/brands/range-rover-service-dubai/suspension-repair', label: 'Range Rover suspension inspection' },
            { path: '/porsche/problems/cayenne-air-suspension', label: 'Cayenne air suspension fault guide' },
          ],
        },
      ],
    },
    ar: {
      description: 'السيارة نازلة من جهة أو تسمع طقطقة فوق المطبات؟ يفحص ديجي-تك في القوز التعليق الهوائي أو المتكيف أو التقليدي حسب تجهيز السيارة.',
      sections: [
        {
          heading: 'السيارة نازلة من جهة أو التعليق يطقطق',
          paragraphs: [
            'لو هبطت زاوية من السيارة بعد الوقوف، اذكر مدة الوقوف وهل يرتفع ذلك الجانب بعد التشغيل. في التعليق الهوائي قد يرتبط الهبوط بتهريب من البالون أو ببلوف النظام أو بحساس الارتفاع. صوت الكمبروسر من العلامات التي تُراجع قبل اقتراح استبداله.',
            'إذا كان الارتفاع طبيعياً لكن السيارة تنطط أو تسمع طقطقة فوق المطبات، قد يبدأ الفحص بالمساعدات أو المقصات أو الجلود أو المفاصل. يتوفر التعليق الهوائي في بعض تجهيزات رنج روفر وبورشه، لذلك نحدد النظام الفعلي أولاً.',
          ],
          links: [
            { path: '/ar/brands/range-rover-service-dubai/suspension-repair', label: 'فحص تعليق رنج روفر' },
            { path: '/ar/brands/porsche-service-dubai/suspension-repair', label: 'فحص نظام تعليق بورشه' },
          ],
        },
      ],
    },
    componentIds: ['air-spring', 'suspension-valve-block', 'ride-height-sensor', 'air-suspension-compressor', 'shock-absorber', 'control-arm', 'suspension-bush', 'ball-joint'],
    symptomIds: ['low-ride-height', 'uneven-ride-height', 'suspension-knocking', 'car-bouncing', 'rough-ride'],
    systemIds: ['range-rover-air-suspension', 'porsche-air-suspension'],
    evidence: [genericEvidence, 'docs/seo/L2/07-manufacturer-system-register.csv', '/porsche/problems/cayenne-air-suspension'],
  },
  {
    id: 'mercedes-suspension-repair-dubai',
    batch: 'L3.3',
    en: {
      description: 'Mercedes sits low overnight or shows a suspension warning? Book a vehicle-specific AIRMATIC or ABC inspection with DIGI-TEC in Al Quoz, Dubai.',
      sections: [
        {
          heading: 'AIRMATIC warning or an overnight drop',
          paragraphs: [
            'For an S-Class, GLE or another Mercedes that sits low after parking, note which corner drops and whether it recovers after startup. On AIRMATIC, the air strut, valve block, compressor and ride-height signal are separate parts of the check. Active Body Control (ABC) uses a different hydraulic arrangement where fitted.',
            'Share a photo of the stance and the exact warning. Inspection identifies the fitted system and whether leak testing, a compatible diagnostic check or a ride-height check is appropriate. Parts and any required calibration are proposed only after the findings and chassis are confirmed.',
          ],
          links: [
            { path: '/mercedes/problems/suspension-dropping-overnight', label: 'Why Mercedes suspension drops overnight' },
            { path: '/mercedes/problems/airmatic-malfunction', label: 'Mercedes AIRMATIC warning guide' },
          ],
        },
      ],
    },
    ar: {
      description: 'هل تهبط مرسيدس بعد الوقوف أو تظهر رسالة تحذير التعليق؟ يفحص ديجي-تك نظام AIRMATIC أو ABC حسب تجهيز السيارة في القوز بدبي.',
      sections: [
        {
          heading: 'تحذير AIRMATIC أو هبوط مرسيدس بعد الوقوف',
          paragraphs: [
            'لو هبطت جهة من مرسيدس بعد الوقوف، صف أي زاوية تهبط وهل تعود السيارة لمستواها بعد التشغيل. في نظام AIRMATIC يشمل مسار الفحص المساعد الهوائي والبلوف والكمبروسر وإشارة حساس الارتفاع حسب النتائج. أما ABC فيستخدم تجهيزاً هيدروليكياً مختلفاً إذا كان مركّباً.',
            'أرسل صورة لوضعية السيارة ونص التحذير. تحدد الورشة النظام المركّب ومسار فحص التهريب أو الارتفاع، وملاءمة القطع وأي ضبط مطلوب بعد تأكيد سبب العطل ورقم الهيكل.',
          ],
        },
      ],
    },
    componentIds: ['air-spring', 'suspension-valve-block', 'air-suspension-compressor', 'ride-height-sensor'],
    symptomIds: ['low-ride-height', 'uneven-ride-height', 'suspension-warning'],
    systemIds: ['mercedes-benz-airmatic', 'mercedes-benz-abc'],
    evidence: [mercedesEvidence, mercedesHistory, '/mercedes/problems/airmatic-malfunction'],
  },
  {
    id: 'steering-repair-dubai',
    batch: 'L3.3',
    en: {
      description: 'Heavy steering, vibration or pulling to one side? DIGI-TEC checks the fitted power steering, rack and related tyres or suspension in Al Quoz, Dubai.',
      sections: [
        {
          heading: 'Steering feels heavy, shakes or pulls to one side',
          paragraphs: [
            'Heavy steering only during parking, a shake at one road speed and pulling when braking are different clues. Tell us what happens at low speed, under braking and when turning. Tyres, alignment or a suspension joint can affect how the car tracks, even when power assistance is working.',
            'A hydraulic system can have a pump, fluid supply and hoses. An electric system requires compatible EPS and supply checks, along with a physical inspection of the steering rack and joints. Selected Porsche configurations add a rear-axle steering actuator, so confirm exact equipment before requesting a calibration or replacement. Stop driving if steering control is compromised.',
          ],
          links: [
            { path: '/services/tire-repair-dubai', label: 'Tyre condition and wear checks' },
            { path: '/porsche/systems/rear-axle-steering', label: 'Porsche rear-axle steering guide' },
          ],
        },
      ],
    },
    ar: {
      description: 'الدركسون ثقيل أو يرجّ أو السيارة تسحب على جهة؟ يفحص ديجي-تك في القوز نظام المساعدة وعلبة الدركسون والإطارات والتعليق حسب الحالة.',
      sections: [
        {
          heading: 'ثقل الدركسون أو رجته أو سحب السيارة لجهة',
          paragraphs: [
            'اذكر هل يثقل الدركسون عند الركن، أو يرجّ عند سرعة معيّنة، أو تسحب السيارة عند الفرملة. لكل عرض مسار فحص مختلف. قد يؤثر ضغط الإطارات أو تآكلها أو زوايا العجلات أو أحد مفاصل التعليق على اتجاه السيارة.',
            'إذا كان نظام المساعدة هيدروليكياً، قد يشمل الفحص الطرمبة والسائل والخراطيم. في النظام الكهربائي قد نحتاج فحص تغذية وحدة EPS والوصلات والجزء الميكانيكي. بعض تجهيزات بورشه تشمل توجيه المحور الخلفي. نحدد التجهيز قبل اقتراح ضبط أو استبدال، ولا تقد السيارة إذا تعذّر التحكم بالتوجيه.',
          ],
          links: [{ path: '/ar/services/tire-repair-dubai', label: 'فحص حالة الكفرات وتآكلها' }],
        },
      ],
    },
    componentIds: ['steering-rack', 'eps-module', 'power-steering-pump', 'rear-steering-actuator', 'ball-joint', 'tyre'],
    symptomIds: ['heavy-steering', 'steering-vibration', 'car-pulling'],
    systemIds: ['porsche-rear-axle-steering'],
    evidence: [genericEvidence, '/porsche/systems/rear-axle-steering', 'docs/seo/L2/06-master-component-register.csv'],
  },
  {
    id: 'mercedes-steering-repair-dubai',
    batch: 'L3.3',
    en: {
      title: 'Mercedes Steering & Power Steering Repair Dubai | DIGI-TEC',
      description: 'Mercedes steering warning, heavy assistance or rack noise? Book a check of the fitted steering system with DIGI-TEC in Al Quoz, Dubai.',
      sections: [
        {
          heading: 'When a Mercedes shows a steering warning',
          paragraphs: [
            'Share the exact message, when it appears and whether assistance feels different at parking speed. Mention recent battery, alignment or suspension work. On a compatible electronic system, supply and fault data help guide inspection of the assistance unit and steering rack. Hydraulic variants require a different check for fluid loss and pump or hose faults.',
            'The chassis and installed system determine whether alignment, a supported calibration or further inspection follows. Do not drive if the warning is accompanied by a loss of steering control.',
          ],
          links: [{ path: '/services/mercedes-diagnostics-dubai', label: 'Mercedes-compatible fault diagnosis' }],
        },
      ],
    },
    ar: {
      description: 'ثقل دركسون مرسيدس أو تحذير في لوحة العدادات؟ يفحص ديجي-تك في القوز نظام التوجيه المركّب ومصدر العطل قبل اقتراح الإصلاح.',
      sections: [
        {
          heading: 'إذا ظهرت رسالة عطل التوجيه في مرسيدس',
          paragraphs: [
            'أرسل نص الرسالة واذكر متى تظهر وهل تحس بثقل الدركسون خصوصاً وقت الركن. شارك أي عمل حديث على البطارية أو الزوايا أو التعليق. بيانات الأعطال وفحص التغذية تفيدان في تقييم مساعد التوجيه الكهربائي وعلبة الدركسون حسب التجهيز. أما النظام الهيدروليكي فيحتاج إلى فحص مختلف لاحتمال نقص السائل أو عطل الطرمبة أو الخرطوم.',
            'يتحدد نطاق فحص الزوايا أو المعايرة المدعومة بعد معرفة رقم الهيكل ونظام التوجيه. لا تقد السيارة إذا صاحب التحذير فقدان القدرة على التوجيه بأمان.',
          ],
          links: [{ path: '/ar/services/mercedes-diagnostics-dubai', label: 'تشخيص أعطال مرسيدس حسب تجهيزها' }],
        },
      ],
    },
    componentIds: ['steering-rack', 'eps-module', 'power-steering-pump'],
    symptomIds: ['heavy-steering'],
    evidence: [mercedesEvidence, 'docs/seo/L2/06-master-component-register.csv'],
  },
];
