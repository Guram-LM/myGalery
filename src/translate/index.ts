import translate from "i18next"
import backend from "i18next-http-backend"
import browserLanguage from "i18next-browser-languagedetector"
import { initReactI18next } from "react-i18next"


translate
    .use(backend)
    .use(browserLanguage)
    .use(initReactI18next)
    .init({
        backend: {
            loadPath: '/{{lng}}/{{ns}}.json'
        },
        fallbackLng: "en", 
        debug: true, 
        interpolation: {
            escapeValue: false, 
        }
    })

export default translate
