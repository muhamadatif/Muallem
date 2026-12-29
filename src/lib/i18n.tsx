"use client";
import { MotionConfig } from "framer-motion";
import { arabicJobCount, formatNumber } from "@/features/jobs/lib/format";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

export type Lang = "ar" | "en";

const translations = {
  ar: {
    siteName: "مُعلِّم",
    nav: {
      how: "كيف نعمل",
      needTeacher: "محتاج مدرس",
      beTeacher: "أنا مدرس",
      faq: "أسئلة شائعة",
      jobs: "الوظائف",
      toggle: "EN",
    },
    hero: {
      badge: "في كل محافظات مصر",
      title: "المدرّس المناسب لمدرستك أقرب مما تتوقّع",
      subtitle:
        "تربط منصّة مُعلِّم المدارس الخاصة والكليّات والحضانات بمدرّسين مؤهّلين في جميع المراحل. أخبرنا بما تحتاج إليه ونرشّح لك الأنسب.",
      cta1: "محتاج مدرس",
      cta2: "أنا مدرس",
      s1: "نراجع شهادات كل مدرّس",
      s2: "من الحضانة إلى الكلية",
      s3: "التسجيل مجاني",
      matched: "اتربطوا الأسبوع ده",
      imageAlt: "أطفال في فصل دراسي",
    },
    how: {
      title: "كيف تعمل الخدمة",
      subtitle: "خطوتان فقط، دون إنشاء حساب ودون رسوم تسجيل.",
      steps: [
        {
          n: "01",
          t: "أخبرنا باحتياجك",
          d: "تنشر المدرسة الوظيفة، ويسجّل المدرّس بياناته. لا يستغرق الأمر أكثر من دقيقتين.",
        },
        {
          n: "02",
          t: "نرشّح لك الأنسب",
          d: "نراجع الطلبات، ونختار أنسب مرشّح، ثم نعرّف الطرفين ببعضهما.",
        },
      ],
    },
    needTeacher: {
      title: "اطلب مدرّسًا لمؤسستك",
      subtitle:
        "إذا كانت مدرستك أو كليّتك أو حضانتك تحتاج مدرّسًا، أرسل لنا التفاصيل وسنرشّح لك أنسب المرشّحين.",
      imageAlt: "مبنى مدرسة",
    },
    beTeacher: {
      title: "مدرس وبتدوّر على شغل؟",
      subtitle:
        "سجّل بياناتك مجانًا، وهنرشّحك للمدارس اللي محتاجة مادتك في مدينتك.",
      imageAlt: "مدرس في فصل دراسي",
    },
    faq: {
      title: "أسئلة بتتسأل كتير",
      items: [
        [
          "التسجيل بفلوس؟",
          "التسجيل مجاني بالكامل للمدرسين والمدارس. إحنا بنحصّل رسوم إدارية بسيطة من المدرسة بس، ولما التوظيف يتم بنجاح. ومعاها ضمان لمدة شهر: لو المدرس ماكملش، بنرشّحلك بديل من غير أي رسوم إضافية.",
        ],
        [
          "بتغطّوا أي محافظات؟",
          "كل محافظات مصر، وبنبدأ بالأماكن اللي فيها طلب أكتر.",
        ],
        [
          "إيه المراحل اللي عندكم؟",
          "من الحضانة للابتدائي والإعدادي والثانوي والكلية، وفي كل المواد.",
        ],
        [
          "بتتأكدوا من المدرسين إزاي؟",
          "بنراجع الشهادات والخبرات بنفسنا قبل ما ننشر أي ملف.",
        ],
        [
          "هنتواصل مع بعض إزاي؟",
          "أول ما نلاقي التوافق، بنعرّف الطرفين على بعض على واتساب أو بالتليفون.",
        ],
      ],
    },
    wizard: {
      next: "التالي",
      back: "رجوع",
      submit: "إرسال",
      submitting: "جارٍ الإرسال...",
      step: "خطوة",
      of: "من",
      successTeacher: "وصلنا ملفك، شكرًا لك! سنراجعه وننشره خلال 24 ساعة.",
      successSchool:
        "طلبك اتنشر وبنراجعه دلوقتي. لو محتاجين أي تفاصيل هنتواصل معاك.",
      error: "حدثت مشكلة أثناء الإرسال. حاول مرة أخرى، أو تواصل معنا عبر واتساب.",
      required: "هذا الحقل مطلوب",
      help: "تحتاج مساعدة؟",
      whatsapp: "واتساب",
    },
    teacher: {
      s1t: "يلا نبدأ! اسمك إيه؟",
      fullName: "الاسم بالكامل",
      phone: "رقم الهاتف (واتساب إن أمكن)",
      s2t: "بتدرّس إيه؟",
      subjects: "المواد (اختر مادة أو أكثر)",
      stage: "المرحلة التعليمية",
      s3t: "ساكن فين؟",
      city: "المحافظة",
      district: "المنطقة",
      yearsExperience: "سنوات الخبرة",
      availability: "موعد البدء المتاح",
      s4t: "نفسك في الراتب إيه؟ (اختياري)",
      salaryMin: "الحد الأدنى للراتب المقبول (جنيه)",
      salaryMax: "الراتب المستهدف (جنيه)",
      notes: "ملاحظات إضافية",
    },
    school: {
      s1t: "عرّفنا بطلبك",
      applicantType: "نوع الطلب",
      applicantTypeInst: "مؤسسة تعليمية (مدرسة / كلية / حضانة)",
      applicantTypeInd: "وليّ أمر يطلب مدرّسًا للمنزل",
      institutionName: "اسم المؤسسة",
      institutionNameInd: "اسم ولي الأمر",
      schoolType: "نوع المؤسسة",
      city: "المحافظة",
      district: "المنطقة",
      contactPerson: "اسم الشخص المسؤول",
      phone: "رقم التليفون (واتساب لو أمكن)",
      email: "البريد الإلكتروني",
      s2t: "ما احتياجكم؟",
      subject: "المواد (اختر مادة أو أكثر)",
      level: "السنة الدراسية",
      stage: "المرحلة التعليمية",
      location: "العنوان",
      s3t: "تفاصيل إضافية (اختياري)",
      salaryMin: "أقل راتب (جنيه)",
      salaryMax: "أعلى راتب (جنيه)",
      requirements: "الشروط المطلوبة",
      notes: "ملاحظات",
    },
    footer: {
      contact: "تواصل معنا",
      description: "منصّة تربط المدارس الخاصة والكليّات والحضانات بمدرّسين مؤهّلين في مصر. التسجيل مجاني للمدرّسين.",
      legal: "معلومات قانونية",
      privacyLabel: "سياسة الخصوصية",
      termsLabel: "الشروط",
      deleteDataLabel: "حذف بياناتي",
      rights: "جميع الحقوق محفوظة.",
    },
    jobs: {
      stripCount: (n: number) => `${arabicJobCount(n, "available")} الآن`,
      stripTitle: "أحدث الوظائف المتاحة",
      stripDesc: "الوظائف دي جاية من مدارس بتدوّر على مدرسين دلوقتي. سجّل ملفك وهنوصلك بأول وظيفة تناسبك.",
      stripCta: "شوف كل الوظائف",
      latestTitle: "وظائف مفتوحة الآن",
      latestDesc: "آخر الوظائف اللي المؤسسات نشرتها. شوفها كلها في صفحة الوظائف.",
      latestCta: "تصفّح جميع الوظائف",
    },
    proofStrip: ["مجاني للمدرسين", "الرسوم على المدرسة بعد التعيين", "ضمان استبدال شهر"],
    faqPageTitle: "أسئلة شائعة",
    notFound: {
      title: "الصفحة اللي بحثت عنها غير موجودة",
      desc: "ربما تم تغيير الرابط أو حذف الصفحة. يمكنك العودة إلى الصفحة الرئيسية أو تصفّح الوظائف المفتوحة.",
      home: "الصفحة الرئيسية",
      jobs: "تصفّح الوظائف المفتوحة",
    },
    stages: ["حضانة", "ابتدائي", "إعدادي", "ثانوي", "كلية"],
    availability: ["فورًا", "خلال شهر", "خلال ثلاثة أشهر"],
  },
  en: {
    siteName: "Muallem",
    nav: {
      how: "How it works",
      needTeacher: "I need a teacher",
      beTeacher: "I am a teacher",
      faq: "FAQ",
      jobs: "Jobs",
      toggle: "AR",
    },
    hero: {
      badge: "Across all of Egypt",
      title: "The right teacher for your school is closer than you think",
      subtitle:
        "Muallem connects private schools, colleges and nurseries with qualified teachers at every level. Tell us what you need and we'll recommend the best fit.",
      cta1: "I need a teacher",
      cta2: "I am a teacher",
      s1: "Free to register",
      s2: "Every teacher verified",
      s3: "Nursery to college",
      matched: "Matched this week",
      imageAlt: "Children in a classroom",
    },
    how: {
      title: "How it works",
      subtitle: "Two steps. No accounts, no sign-up fees.",
      steps: [
        {
          n: "01",
          t: "Tell us what you need",
          d: "Schools post a vacancy, teachers share their profile. Two minutes, tops.",
        },
        {
          n: "02",
          t: "We find the best fit",
          d: "We review requests, pick the strongest candidates and introduce both sides.",
        },
      ],
    },
    needTeacher: {
      title: "Need a teacher?",
      subtitle:
        "If your school, college or nursery is hiring, share the details and we'll recommend the right people.",
      imageAlt: "School building",
    },
    beTeacher: {
      title: "Teacher looking for work?",
      subtitle:
        "Register for free and we'll recommend you to schools hiring for your subject in your city.",
      imageAlt: "Teacher in classroom",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        [
          "Does it cost anything to sign up?",
          "Registration is completely free for teachers and schools. We charge a small admin fee to the school only when a hire is successful, backed by a one-month guarantee: if the teacher doesn't work out, we'll recommend a replacement at no extra cost.",
        ],
        [
          "Which governorates do you cover?",
          "All of Egypt. We start where the demand is.",
        ],
        [
          "Which education levels?",
          "Nursery, primary, prep, secondary and college, across all subjects.",
        ],
        [
          "How do you verify teachers?",
          "We manually review degrees and experience before publishing any profile.",
        ],
        [
          "How will we get in touch?",
          "Once there's a match, we introduce both sides over WhatsApp or phone.",
        ],
      ],
    },
    wizard: {
      next: "Next",
      back: "Back",
      submit: "Submit",
      submitting: "Sending...",
      step: "Step",
      of: "of",
      successTeacher:
        "Thank you! We've received your profile and will review and publish it within 24 hours.",
      successSchool:
        "Thank you! We've received your vacancy and will review and publish it within 24 hours. We'll contact you on WhatsApp.",
      error:
        "Something went wrong. Please try again or contact us on WhatsApp.",
      required: "Please fill in this field",
      help: "Need help?",
      whatsapp: "WhatsApp",
    },
    teacher: {
      s1t: "Let's start! What's your name?",
      fullName: "Full name",
      phone: "Phone number (WhatsApp if possible)",
      s2t: "What do you teach?",
      subjects: "Subjects (select one or more)",
      stage: "Education stage",
      s3t: "Where are you based?",
      city: "Governorate",
      district: "Area",
      yearsExperience: "Years of experience",
      availability: "When can you start?",
      s4t: "What are you looking for? (optional)",
      salaryMin: "Minimum acceptable salary (EGP)",
      salaryMax: "Ideal salary (EGP)",
      notes: "Anything you'd like to add?",
    },
    school: {
      s1t: "Tell us about your request",
      applicantType: "Request type",
      applicantTypeInst: "Educational institution (school / college / nursery)",
      applicantTypeInd: "Parent / Home tutoring request",
      institutionName: "Institution name (school / college / nursery)",
      institutionNameInd: "Parent's full name",
      schoolType: "Institution type (Private School / College / Nursery)",
      city: "Governorate",
      district: "Area",
      contactPerson: "Contact person",
      phone: "Phone (WhatsApp if possible)",
      email: "Email",
      s2t: "Who are you looking for?",
      subject: "Subjects",
      level: "Year / grade",
      stage: "Education stage",
      location: "Address",
      s3t: "More details (optional)",
      salaryMin: "Minimum salary (EGP)",
      salaryMax: "Maximum salary (EGP)",
      requirements: "Requirements",
      notes: "Notes",
    },
    footer: {
      contact: "Contact",
      description: "A platform connecting private schools, colleges and nurseries with qualified teachers in Egypt. Registration is free for teachers.",
      legal: "Legal",
      privacyLabel: "Privacy Policy",
      termsLabel: "Terms",
      deleteDataLabel: "Delete my data",
      rights: "All rights reserved.",
    },
    jobs: {
      stripCount: (n: number) => `${formatNumber(n)} jobs available now`,
      stripTitle: "Latest open jobs",
      stripDesc: "These jobs come from schools hiring now. Register your profile and we’ll connect you to the first role that fits.",
      stripCta: "See all jobs",
      latestTitle: "Open jobs now",
      latestDesc: "The latest jobs published by institutions. See all of them on the jobs page.",
      latestCta: "See all jobs",
    },
    proofStrip: ["Free for teachers", "Fees charged to the school after placement", "One-month replacement guarantee"],
    faqPageTitle: "Frequently asked questions",
    notFound: {
      title: "The page you're looking for doesn't exist",
      desc: "The link may have changed or the page may have been removed. You can go back to the home page or browse open jobs.",
      home: "Home",
      jobs: "Browse open jobs",
    },
    stages: ["Nursery", "Primary", "Prep", "Secondary", "College"],
    availability: ["Immediately", "Within 1 month", "Within 3 months"],
  },
};

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (typeof translations)["ar"];
};
const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("lang");
    const saved = fromUrl === "en" || fromUrl === "ar" ? (fromUrl as Lang) : (localStorage.getItem("lang") as Lang) || "ar";
    setLangState(saved);
  }, []);
  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", l);
      window.history.replaceState({}, "", url);
    }
  };
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
