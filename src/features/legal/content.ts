import { SITE_EMAIL } from "@/lib/site";

export type LegalSection = { title: { ar: string; en: string }; body: { ar: string; en: string }[] };

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: { ar: "مين إحنا", en: "Who we are" },
    body: [
      {
        ar: `مُعلِّم منصة بتربط المدارس والكليات والحضانات وأولياء الأمور بمدرسين. للتواصل معانا: ${SITE_EMAIL}.`,
        en: `Muallem is a platform that connects schools, colleges, nurseries and parents with teachers. Contact us at ${SITE_EMAIL}.`,
      },
    ],
  },
  {
    title: { ar: "البيانات اللي بنجمعها", en: "What we collect" },
    body: [
      {
        ar: "من المدرسين: الاسم، رقم التليفون، البريد الإلكتروني، المحافظة والمدينة، المواد والمراحل، سنين الخبرة، الراتب المتوقع، وأي سيرة ذاتية تختار ترفعها.",
        en: "From teachers: name, phone, email, governorate and city, subjects and stages, years of experience, expected salary, and any CV you choose to upload.",
      },
      {
        ar: "من المؤسسات: اسم المؤسسة ونوعها، المحافظة والعنوان، بيانات المسؤول للتواصل، والمواد والمراحل المطلوبة.",
        en: "From institutions: institution name and type, governorate and address, contact person details, and the subjects and stages needed.",
      },
    ],
  },
  {
    title: { ar: "ليه بنجمعها", en: "Why we use it" },
    body: [
      {
        ar: "عشان نطابق المدرسين بالوظايف المناسبة، ونتواصل معاك، ونحسّن الخدمة.",
        en: "To match teachers with suitable jobs, to contact you, and to improve the service.",
      },
    ],
  },
  {
    title: { ar: "مين بيشوف بياناتك", en: "Who sees your data" },
    body: [
      {
        ar: "الوظايف المعروضة على الموقع ما بتعرضش اسم المؤسسة ولا بيانات التواصل. بياناتك بتتشارك مع المؤسسة بس لما تقدّم على وظيفة، أو لما نرشّحك ليها بموافقتك. مش بنبيع بياناتك.",
        en: "Public job listings do not show the institution's name or contact details. Your details are shared with an institution only when you apply for a job, or when we propose you with your consent. We do not sell your data.",
      },
    ],
  },
  {
    title: { ar: "قد إيه بنحتفظ بيها", en: "How long we keep it" },
    body: [
      {
        ar: "بنحتفظ بالبيانات طول ما ملفك أو طلبك نشط. السير الذاتية بتتخزن بشكل خاص، ومتاحة لفريق مُعلِّم بس.",
        en: "We keep data while your profile or request is active. CVs are stored privately and are only available to the Muallem team.",
      },
    ],
  },
  {
    title: { ar: "حقوقك", en: "Your rights" },
    body: [
      {
        ar: `تقدر تطلب تعديل أو حذف بياناتك في أي وقت بمراسلتنا على ${SITE_EMAIL}، وهنرد عليك.`,
        en: `You can ask us to correct or delete your data at any time by emailing ${SITE_EMAIL}. We will reply.`,
      },
    ],
  },
  {
    title: { ar: "الكوكيز", en: "Cookies" },
    body: [
      {
        ar: "الموقع بيستخدم كوكيز أساسية لتشغيل الصفحات، ولوحة الإدارة بتستخدم كوكي تسجيل دخول خاص بيها.",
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
        ar: "أنت مسؤول عن دقة المعلومات اللي بتدخلها، وعن الالتزام بيها في أي اتفاق تعقده.",
        en: "You are responsible for the accuracy of the information you provide and for honouring any agreement you make.",
      },
    ],
  },
  {
    title: { ar: "دور مُعلِّم", en: "Muallem's role" },
    body: [
      {
        ar: "مُعلِّم وسيط بيعرّف المدارس والمدرسين ببعض. مش بنضمن تعيين ولا مدرس بعينه، والاتفاق النهائي بين الطرفين.",
        en: "Muallem introduces schools and teachers to each other. We do not guarantee any placement or any specific teacher; the final agreement is between the two parties.",
      },
    ],
  },
  {
    title: { ar: "الرسوم", en: "Fees" },
    body: [
      {
        ar: "التسجيل للمدرسين مجاني. أي رسوم على التعيين الناجح بتتحدد وتتعلن للطرفين قبل أي اتفاق.",
        en: "Registration is free for teachers. Any fee on a successful placement is set and disclosed to both parties before any agreement.",
      },
    ],
  },
  {
    title: { ar: "الوظايف المعروضة", en: "Listed jobs" },
    body: [
      {
        ar: "الوظايف بتتراجع قبل ما تتنشر، ومُعلِّم مش مسؤول عن الإعلانات اللي بتطلع من المؤسسات نفسها.",
        en: "Jobs are reviewed before they are published. Muallem is not responsible for the content that institutions provide.",
      },
    ],
  },
  {
    title: { ar: "إيقاف الحساب", en: "Suspension" },
    body: [
      {
        ar: "نقدر نوقف أو نشيل أي ملف أو طلب بيخالف الشروط دي.",
        en: "We may suspend or remove any profile or request that breaks these terms.",
      },
    ],
  },
  {
    title: { ar: "القانون الحاكم", en: "Governing law" },
    body: [
      {
        ar: "الشروط دي بتخضع لقوانين جمهورية مصر العربية.",
        en: "These terms are governed by the laws of the Arab Republic of Egypt.",
      },
    ],
  },
];
