import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"


const AboutContent = () => {
  const {t} = useTranslation()
  return (
    <div className="relative z-10 max-w-3xl text-center bg-white/10 backdrop-blur-lg p-10 rounded-2xl shadow-2xl text-white">
      <h1 className="text-5xl font-bold mb-6">{t("about.title")}</h1>
      <p className="text-lg text-gray-200 leading-relaxed mb-6">
        {t("about.paragraph1")}  
      </p>
      <p className="text-lg text-gray-200 leading-relaxed mb-6">
        {t("about.paragraph2")}
      </p>
      <Link
        to="/"
        className="inline-block mt-6 px-8 py-3 bg-teal-500 hover:bg-teal-600 rounded-full font-semibold shadow-lg transition"
      >
        {t("about.button")}
      </Link>
    </div>
  )
}

export default AboutContent