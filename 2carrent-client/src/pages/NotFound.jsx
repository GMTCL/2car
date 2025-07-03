import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const NotFound = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-orange-600">404</h1>
        <h2 className="text-3xl font-bold mt-6 mb-4">{t("notFound.title")}</h2>
        <p className="text-gray-600 max-w-md mx-auto mb-8">
          {t("notFound.subtitle")}
        </p>
        <Link 
          to="/"
          className="inline-flex items-center bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-md font-medium"
        >
          <FaArrowLeft className="mr-2" />
          {t("notFound.backToHome")}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;