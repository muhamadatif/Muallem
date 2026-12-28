import { SITE_EMAIL } from "@/lib/site";

export type LegalSection = { title: { ar: string; en: string }; body: { ar: string; en: string }[] };

// TODO: Mention parents here if a parent/home-tutoring flow is added later.
export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: { ar: "من نحن", en: "Who we are" },
    body: [
      {
        ar: `مُعلِّم منصّة تربط المدارس والكليّات والحضانات بمدرّسين. للتواصل معنا: ${SITE_EMAIL}.`,
        en: `Muallem is a platform that connects schools, colleges and nurseries with teachers. Contact us at ${SITE_EMAIL}.`,
      },
    ],
  },
  {
    title: { ar: "البيانات التي نجمعها", en: "What we collect" },
    body: [
      {
        ar: "من المدرّسين: الاسم، ورقم الهاتف، والبريد الإلكتروني، والمحافظة والمنطقة، والمواد والمراحل، وسنوات الخبرة، والراتب المتوقّع، والسيرة الذاتية التي يرفعها المدرّس عند التسجيل (إجبارية).",
        en: "From teachers: name, phone, email, governorate and area, subjects and stages, years of experience, expected salary, and the CV uploaded during registration (required).",
      },
      {
        ar: "من المؤسسات: اسم المؤسسة ونوعها، والمحافظة والعنوان، وبيانات الشخص المسؤول للتواصل، والمواد والمراحل المطلوبة.",
        en: "From institutions: institution name and type, governorate and address, contact person details, and the subjects and stages needed.",
      },
    ],
  },
  {
    title: { ar: "لماذا نجمعها", en: "Why we use it" },
    body: [
      {
        ar: "لمطابقة المدرّسين بالوظائف المناسبة، وإرسال بيانات المدرّس وسيرته إلى المدارس والحضانات اللي بتوظّف على المنصة، والتواصل معك، وتحسين الخدمة.",
        en: "To match teachers with suitable jobs, to send teacher details and CVs to schools and nurseries hiring on the platform, to contact you, and to improve the service.",
      },
    ],
  },
  {
    title: { ar: "من يطّلع على بياناتك", en: "Who sees your data" },
    body: [
      {
        ar: "بيانات المدرّس وسيرته الذاتية بتتخزّن على المنصة وبتتبعت للمدارس والحضانات اللي بتوظّف على المنصة عشان يراجعوا ملفه ويقابلوه ويوظفوه، وبصفة خاصة عند تقديمك على وظيفة أو عند ترشيحنا لك بموافقتك. لا تعرض الوظائف المنشورة على الموقع اسم المؤسسة أو بيانات التواصل، ولا نبيع بياناتك.",
        en: "Teacher details and CVs are stored on the platform and sent to schools and nurseries hiring on the platform so they can review, interview and hire teachers — in particular when you apply for a job or when we propose you with your consent. Public job listings do not show the institution's name or contact details, and we do not sell your data.",
      },
    ],
  },
  {
    title: { ar: "مدة الاحتفاظ بالبيانات", en: "How long we keep it" },
    body: [
      {
        ar: "نحتفظ ببيانات المدرّس وسيرته الذاتية ما دام ملفه أو طلبه نشطًا. تُخزَّن السير الذاتية بسرّية، ولا تُتاح إلا لفريق مُعلِّم وللمدارس والحضانات اللي بتوظّف على المنصة حسب ما هو موضّح أعلاه.",
        en: "We keep teacher details and CVs while the profile or request is active. CVs are stored privately and are only available to the Muallem team and to schools and nurseries hiring on the platform as explained above.",
      },
    ],
  },
  {
    title: { ar: "حقوقك", en: "Your rights" },
    body: [
      {
        ar: `تقدر تطلب مسح بياناتك وسيرتك الذاتية أو تعديلها في أي وقت بمراسلتنا على ${SITE_EMAIL}، وسنرد عليك خلال 30 يومًا.`,
        en: `You can request deletion of your data and CV, or ask us to correct them, at any time by emailing ${SITE_EMAIL}. We will reply within 30 days.`,
      },
    ],
  },
  {
    title: { ar: "ملفات تعريف الارتباط", en: "Cookies" },
    body: [
      {
        ar: "يستخدم الموقع ملفات تعريف ارتباط أساسية لتشغيل الصفحات، وتستخدم منطقة الإدارة ملف تسجيل الدخول الخاص بها.",
        en: "The site uses essential cookies to run its pages, and the admin area uses its own login cookie.",
      },
    ],
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    title: { ar: "استخدام الموقع", en: "Using the site" },
    body: [
      {
        ar: "أنت مسؤول عن دقة المعلومات التي تدخلها، وعن الالتزام بها في أي اتفاق تعقده.",
        en: "You are responsible for the accuracy of the information you provide and for honouring any agreement you make.",
      },
    ],
  },
  {
    title: { ar: "دور مُعلِّم", en: "Muallem's role" },
    body: [
      {
        ar: "مُعلِّم وسيط يعرّف المدارس بالمدرّسين. ولا نضمن تعيين أي مدرّس بعينه، والاتفاق النهائي بين الطرفين.",
        en: "Muallem introduces schools and teachers to each other. We do not guarantee any placement or any specific teacher; the final agreement is between the two parties.",
      },
    ],
  },
  {
    title: { ar: "الرسوم", en: "Fees" },
    body: [
      {
        ar: "التسجيل للمدرّسين مجاني. وتُحصَّل رسوم إدارية من المدرسة فقط عند نجاح التوظيف، وتُعلن قبل أي اتفاق.",
        en: "Registration is free for teachers. An admin fee is charged to the school only on a successful placement, disclosed before any agreement.",
      },
    ],
  },
  {
    title: { ar: "الضمان", en: "Guarantee" },
    body: [
      {
        ar: "إذا لم يستمر المدرّس في العمل خلال الشهر الأول من التعيين، نرشّح بديلًا دون رسوم إضافية.",
        en: "If the teacher does not continue through the first month of the placement, we recommend a replacement at no extra cost.",
      },
    ],
  },
  {
    title: { ar: "الوظائف المعروضة", en: "Listed jobs" },
    body: [
      {
        ar: "تُراجع الوظائف قبل نشرها، ولا تتحمّل مُعلِّم مسؤولية الإعلانات المنشورة من المؤسسات نفسها.",
        en: "Jobs are reviewed before they are published. Muallem is not responsible for the content that institutions provide.",
      },
    ],
  },
  {
    title: { ar: "إيقاف الحساب", en: "Suspension" },
    body: [
      {
        ar: "يحق لنا إيقاف أو إزالة أي ملف أو طلب يخالف هذه الشروط.",
        en: "We may suspend or remove any profile or request that breaks these terms.",
      },
    ],
  },
  {
    title: { ar: "القانون الواجب التطبيق", en: "Governing law" },
    body: [
      {
        ar: "تخضع هذه الشروط لقوانين جمهورية مصر العربية.",
        en: "These terms are governed by the laws of the Arab Republic of Egypt.",
      },
    ],
  },
];
