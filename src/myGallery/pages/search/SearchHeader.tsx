import { useTranslation } from 'react-i18next';

const SearchHeader = () => {
  const { t } = useTranslation();

  return (
    <div className="text-center mb-8">
      <h1 className="text-5xl py-2 font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
        {t('search.title')}
      </h1>
      <p className="text-gray-600 text-lg">{t('search.subtitle')}</p>
    </div>
  );
};

export default SearchHeader;
