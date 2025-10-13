import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const ErrorPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-4">
      <h1 className="text-9xl font-bold text-red-500 mb-6">500</h1>

      <p className="text-xl md:text-2xl mb-4 text-center">
        {t('error.500.title')}
      </p>
      <p className="text-gray-400 mb-8 text-center">
        {t('error.500.description')}
      </p>

      <div className="flex gap-4">
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-red-500 hover:bg-red-600 rounded-lg transition-colors font-semibold"
        >
          {t('error.500.retry')}
        </button>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 border border-red-500 hover:bg-red-500/20 rounded-lg transition-colors font-semibold"
        >
          {t('error.500.home')}
        </button>
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-red-900 via-gray-900 to-black opacity-20 -z-10" />
    </div>
  );
};

export default ErrorPage;
