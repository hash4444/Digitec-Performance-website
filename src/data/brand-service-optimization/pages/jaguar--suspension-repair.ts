import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "F-TYPE Adaptive Dynamics warning or a new knock",
        "paragraphs": [
          "On an F-TYPE with Adaptive Dynamics, a persistent damper warning and a single knock on a driveway call for different clues. Tell us whether the warning follows a setting change and whether you can locate the knock on one side. Dampers, bushes and wheel or tyre work can then be considered against the exact build. Inspection access is confirmed for the installed system before any control-unit operation is discussed."
        ],
        "links": [
          {
            "path": "/brands/jaguar-service-dubai",
            "label": "Jaguar fitted systems and repair enquiry"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "تحذير Adaptive Dynamics أو طقطقة جديدة في جاكوار F-TYPE",
        "paragraphs": [
          "في F-TYPE المجهزة بنظام Adaptive Dynamics، يختلف تحذير المساعدات المستمر عن طقطقة واحدة عند مدخل مرتفع. اذكر هل يظهر التحذير بعد تغيير وضع القيادة وهل يمكنك تحديد جهة الصوت. تُراجع المساعدات والجلد وأي عمل على العجلات أو الإطارات حسب تجهيز السيارة. تتأكد الورشة من إمكانية الفحص لهذا النظام قبل بحث أي إجراء على وحدة التحكم."
        ],
        "links": [
          {
            "path": "/ar/brands/jaguar-service-dubai",
            "label": "أنظمة جاكوار ونطاق استفسار الصيانة"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
