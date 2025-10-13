import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPhone,
  faEnvelope,
  faMapMarkerAlt,
} from '@fortawesome/free-solid-svg-icons';
import {
  faFacebook,
  faInstagram,
  faTwitter,
  faLinkedin,
} from '@fortawesome/free-brands-svg-icons';
import type { TFunction } from 'i18next';

interface ContactInfoProps {
  t: TFunction;
}

const ContactInfo: React.FC<ContactInfoProps> = ({ t }) => {
  return (
    <div className="text-white space-y-6">
      <h2 className="text-4xl font-bold">{t('contact.title')}</h2>
      <p className="text-gray-300">{t('contact.description')}</p>

      <div className="space-y-4">
        <p className="flex items-center gap-3">
          <FontAwesomeIcon icon={faEnvelope} />
          <span className="text-teal-400 text-xl"></span> {t('contact.email')}
        </p>
        <p className="flex items-center gap-3">
          <FontAwesomeIcon icon={faPhone} />
          <span className="text-teal-400 text-xl"></span> {t('contact.phone')}
        </p>
        <p className="flex items-center gap-3">
          <FontAwesomeIcon icon={faMapMarkerAlt} />
          <span className="text-teal-400 text-xl"></span> {t('contact.address')}
        </p>
      </div>

      <div className="flex gap-4 pt-4">
        <a
          href="#"
          className="p-3 rounded-full bg-white/10 hover:bg-blue-100 transition"
        >
          <FontAwesomeIcon
            icon={faFacebook}
            className="text-blue-600 w-6 h-6"
          />
        </a>
        <a
          href="#"
          className="p-3 rounded-full bg-white/10 hover:bg-pink-100 transition"
        >
          <FontAwesomeIcon
            icon={faInstagram}
            className="text-pink-500 w-6 h-6"
          />
        </a>
        <a
          href="#"
          className="p-3 rounded-full bg-white/10 hover:bg-blue-100 transition"
        >
          <FontAwesomeIcon icon={faTwitter} className="text-blue-400 w-6 h-6" />
        </a>
        <a
          href="#"
          className="p-3 rounded-full bg-white/10 hover:bg-blue-200 transition"
        >
          <FontAwesomeIcon
            icon={faLinkedin}
            className="text-blue-700 w-6 h-6"
          />
        </a>
      </div>
    </div>
  );
};

export default ContactInfo;
