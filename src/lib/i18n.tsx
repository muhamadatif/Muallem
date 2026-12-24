"use client";
import { MotionConfig } from "framer-motion";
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
      how: "إزاي بنشتغل",
      needTeacher: "محتاج مدرس",
      beTeacher: "أنا مدرس",
      faq: "أسئلة شائعة",
      jobs: "الوظايف",
      toggle: "EN",
    },
    hero: {
      badge: "في كل محافظات مصر",
      title: "المدرس المناسب لمدرستك.. أقرب مما تتخيل",
      subtitle:
        "مُعلِّم بيربط المدارس الخاصة والكليات والحضانات بمدرسين مؤهلين في كل المراحل. قولّنا محتاج إيه، وإحنا نرشّحلك الأنسب.",
      cta1: "محتاج مدرس",
      cta2: "أنا مدرس",
      s1: "التسجيل مجاني",
      s2: "بنراجع شهادات كل مدرس",
      s3: "من الحضانة للكلية",
      matched: "اتربطوا الأسبوع ده",
      matchedN: "12 مدرس",
    },
    how: {
      title: "الموضوع بسيط",
      subtitle: "خطوتين وخلاص. من غير حساب ومن غير رسوم تسجيل.",
      steps: [
        {
          n: "01",
          t: "قولّنا محتاج إيه",
          d: "المدرسة تنزّل الوظيفة، والمدرس يسجّل بياناته. دقيقتين بالكتير.",
        },
        {
          n: "02",
          t: "إحنا نرشّحلك الأنسب",
          d: "بنراجع الطلبات، ونختار أنسب مرشح، ونعرّف الطرفين على بعض.",
        },
      ],
    },
    needTeacher: {
      title: "محتاج مدرس؟",
      subtitle:
        "لو مدرستك أو كليتك أو حضانتك محتاجة مدرس، اكتبلنا التفاصيل وإحنا هنرشّحلك أنسب الناس.",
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
          "التسجيل مجاني بالكامل للمدرسين والمدارس. وبنحصّل رسوم إدارية بسيطة من المدرسة فقط لما التوظيف يتم بنجاح، ومعاها ضمان لمدة شهر: لو المدرس ماكملش، بنرشّحلك بديل من غير أي رسوم إضافية.",
        ],
        [
          "بتغطّوا أنهي محافظات؟",
          "كل محافظات مصر، وبنبدأ من الأماكن اللي فيها طلب أكتر.",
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
      submitting: "ثواني ونبعت...",
      step: "خطوة",
      of: "من",
      successTeacher: "وصلنا ملفك، شكرًا ليك! هنراجعه وننشره خلال 24 ساعة.",
      successSchool:
        "وصلنا طلبك، شكرًا ليكم! هنراجعه وننشره خلال 24 ساعة، وهنكلّمك على واتساب.",
      error: "حصلت مشكلة وإحنا بنبعت. جرّب تاني، أو كلّمنا على واتساب.",
      required: "لازم تملا الخانة دي",
    },
    teacher: {
      s1t: "يلا نبدأ! اسمك إيه؟",
      fullName: "الاسم بالكامل",
      phone: "رقم التليفون (واتساب لو أمكن)",
      s2t: "بتدرّس إيه؟",
      subjects: "المواد (اختر مادة أو أكثر)",
      stage: "المرحلة التعليمية",
      s3t: "ساكن فين؟",
      city: "المحافظة",
      district: "المدينة",
      yearsExperience: "سنين الخبرة",
      availability: "تقدر تبدأ إمتى؟",
      s4t: "نفسك في إيه؟ (اختياري)",
      salaryMin: "أقل راتب مناسب ليك (جنيه)",
      salaryMax: "الراتب اللي بتطمح له (جنيه)",
      notes: "عايز تضيف حاجة؟",
    },
    school: {
      s1t: "عرّفنا على طلبك",
      applicantType: "نوع الطلب",
      applicantTypeInst: "مؤسسة تعليمية (مدرسة / كلية / حضانة)",
      applicantTypeInd: "ولي أمر / طلب مدرس للمنزل",
      institutionName: "اسم المؤسسة (مدرسة / كلية / حضانة)",
      institutionNameInd: "اسم ولي الأمر",
      schoolType: "نوع المؤسسة (مدرسة خاصة / كلية / حضانة)",
      city: "المحافظة",
      district: "المدينة",
      contactPerson: "اسم الشخص المسؤول",
      phone: "رقم التليفون (واتساب لو أمكن)",
      email: "البريد الإلكتروني",
      s2t: "محتاجين مدرس إيه؟",
      subject: "المواد",
      level: "السنة الدراسية",
      stage: "المرحلة التعليمية",
      location: "العنوان",
      s3t: "تفاصيل أكتر (اختياري)",
      salaryMin: "أقل راتب (جنيه)",
      salaryMax: "أعلى راتب (جنيه)",
      requirements: "الشروط المطلوبة",
      notes: "ملاحظات",
    },
    footer: {
      contact: "تواصل معانا",
      legal: "معلومات قانونية",
      privacyLabel: "الخصوصية",
      termsLabel: "الشروط",
      rights: "جميع الحقوق محفوظة.",
    },
    stages: ["حضانة", "ابتدائي", "إعدادي", "ثانوي", "كلية"],
    availability: ["على طول", "خلال شهر", "خلال 3 شهور"],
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
      matchedN: "12 teachers",
    },
    how: {
      title: "Simple by design",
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
      district: "City",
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
      district: "City",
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
      legal: "Legal",
      privacyLabel: "Privacy",
      termsLabel: "Terms",
      rights: "All rights reserved.",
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
    const saved = (localStorage.getItem("lang") as Lang) || "ar";
    setLangState(saved);
  }, []);
  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const setLang = (l: Lang) => setLangState(l);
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
