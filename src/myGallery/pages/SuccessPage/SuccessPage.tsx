import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const SuccessPage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex items-center justify-center  bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
      <div className="max-w-md w-full text-center bg-white/20 backdrop-blur-lg rounded-2xl shadow-2xl p-10 space-y-6">
        <FontAwesomeIcon 
            icon={faCircleCheck} 
            className="text-6xl md:text-7xl text-green-400 mb-4 mx-auto" 
        />
        <h1 className="text-4xl md:text-5xl font-bold text-white">
           {t("contact.form.success")}
        </h1>
        <p className="text-gray-100 text-lg md:text-xl">
          {t("contact.successDescription") || "Thank you for reaching out! We will contact you soon."}
        </p>
        <Link
          to="/"
          className="inline-block mt-6 px-6 py-3 bg-white/90 hover:bg-white text-teal-600 font-semibold rounded-full shadow-lg transition"
        >
          {t("contact.backHome") || "Back to Home"}
        </Link>
      </div>
    </div>
  );
};

export default SuccessPage;
