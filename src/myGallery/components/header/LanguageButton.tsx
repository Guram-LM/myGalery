import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import type { i18n as I18nType } from "i18next";

interface Language {
  code: string;
  label: string;
}

interface LanguageButtonProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>; 
  i18n: I18nType;
  languages: Language[];
  changeLanguage: (lng: string) => void;
}

const LanguageButton: React.FC<LanguageButtonProps> = ({open, setOpen, i18n, languages, changeLanguage,}) => {
  return (
    <div className="relative inline-block text-left">

      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2 bg-teal-500 text-white rounded-full shadow-md hover:bg-teal-600 transition"
      >
        <FontAwesomeIcon icon={faGlobe} className="w-4 h-4" />
        <span className="font-semibold">
          {languages.find((l) => l.code === i18n.language)?.label || "English"}
        </span>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={`block w-full text-left px-4 py-2 text-sm transition
                ${
                  i18n.language === lang.code
                    ? "bg-teal-100 font-semibold text-teal-700"
                    : "hover:bg-gray-100 text-gray-800"
                }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageButton;
