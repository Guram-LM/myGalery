import { useTranslation } from "react-i18next";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

const Contact = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center px-4">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 p-8 rounded-2xl bg-white/10 backdrop-blur-lg shadow-2xl">
        <ContactInfo t={t} />
        <ContactForm t={t} />
      </div>
    </div>
  );
};

export default Contact;
