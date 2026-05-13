import { useState } from "react";

const Language = () => {

  const [open, setOpen] = useState(false);

  const [currentLanguage, setCurrentLanguage] = useState("English");

  const translations = {
    English: {
      home: "Home",
      experiences: "Experiences",
      services: "Services",
    },

    العربية: {
      home: "الرئيسية",
      experiences: "التجارب",
      services: "الخدمات",
    },

    Français: {
      home: "Accueil",
      experiences: "Expériences",
      services: "Services",
    },
  };

  const languages = Object.keys(translations);

  const toggleLanguage = () => {
    setOpen(!open);
  };

  const selectLanguage = (lang) => {
    setCurrentLanguage(lang);
    setOpen(false);
  };

  return {
    open,
    toggleLanguage,
    languages,
    currentLanguage,
    selectLanguage,
    translations,
  };
};

export default Language;