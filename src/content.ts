export const languages = [
  { code: "az", name: "Azərbaycanca" },
  { code: "en", name: "English" },
] as const;

export type Language = (typeof languages)[number]["code"];
export const ownerName = "Elvin Aliyev";

export const content = {
  az: {
    title: `${ownerName} | Elvinalv.dev`,
    description: `${ownerName} — front-end portfel, texniki bacarıqlar və MeqaFlix layihəsi.`,
    skip: "Məzmuna keç",
    nav: {
      label: "Əsas naviqasiya",
      home: "Ana səhifə",
      projects: "Layihələr",
      about: "Haqqımda",
      contact: "Əlaqə",
      language: "Saytın dili",
    },
    hero: {
      availability: "Yeni layihələrə açığam",
      role: "proqramçı",
      description: "React, TypeScript və Tailwind CSS ilə sürətli və fərqli ekranlara uyğun veb tətbiqlər hazırlayıram.",
      action: "Layihələrə bax",
    },
    skills: {
      label: "Texniki bacarıqlar",
      HTML5: "Semantik struktur",
      CSS3: "Qabaqcıl üslublar",
      JavaScript: "Müasir ES6+ imkanları",
      React: "Komponent arxitekturası",
      Tailwind: "Köməkçi CSS sinifləri",
      TypeScript: "Tip təhlükəsizliyi",
    },
    project: {
      kind: "Veb tətbiqi",
      image: "MeqaFlix ana səhifəsində Interstellar filmi",
      description: "Film və serialları kəşf etmək üçün veb kataloq.",
      comingSoon: "Yaxında",
      upcomingDescription: "Növbəti layihə burada paylaşılacaq.",
    },
    about: {
      title: "Sadə və rahat veb interfeyslər hazırlayıram.",
      introduction: "Front-end proqramçıyam. Səhifələri elə qururam ki, məzmunu oxumaq və lazım olanı tapmaq həm telefonda, həm də kompüterdə rahat olsun.",
      currentProject: "MeqaFlix-də film və serialları bir yerdə kəşf etmək üçün veb kataloq hazırladım.",
      action: "MeqaFlix layihəsinə bax",
    },
    contact: {
      phone: "Telefon nömrəsi",
      email: "E-poçt",
    },
    copyright: "Bütün hüquqlar qorunur.",
  },
  en: {
    title: `${ownerName} | Elvinalv.dev`,
    description: `${ownerName} — front-end portfolio, technical skills, and the MeqaFlix project.`,
    skip: "Skip to content",
    nav: {
      label: "Main navigation",
      home: "Home",
      projects: "Projects",
      about: "About",
      contact: "Contact",
      language: "Site language",
    },
    hero: {
      availability: "Open to new projects",
      role: "Developer",
      description: "I build fast, responsive web applications with React, TypeScript, and Tailwind CSS.",
      action: "View my work",
    },
    skills: {
      label: "Technical skills",
      HTML5: "Semantic markup",
      CSS3: "Advanced styling",
      JavaScript: "Modern ES6+ features",
      React: "Component architecture",
      Tailwind: "Utility-first CSS",
      TypeScript: "Type safety",
    },
    project: {
      kind: "Web application",
      image: "Interstellar featured on the MeqaFlix home page",
      description: "A web catalog for discovering films and TV series.",
      comingSoon: "Coming soon",
      upcomingDescription: "The next project will be featured here.",
    },
    about: {
      title: "I build web interfaces that are easy to use.",
      introduction: "I’m a front-end developer. I build pages that make it easy to read and find what you need on a phone or a desktop.",
      currentProject: "I built MeqaFlix as a web catalog for discovering films and TV series in one place.",
      action: "View the MeqaFlix project",
    },
    contact: {
      phone: "Phone number",
      email: "Email",
    },
    copyright: "All rights reserved.",
  },
};
