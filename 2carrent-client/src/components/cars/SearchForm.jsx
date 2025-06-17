import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaMapMarkerAlt, FaCalendarAlt, FaSearch, FaTimes } from 'react-icons/fa';

const SearchForm = ({ isCompact = false }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState({
    location: '',
    pickupDate: '',
    returnDate: '',
    carType: ''
  });

  // ตั้งค่าข้อมูลเริ่มต้นจาก URL parameters
  useEffect(() => {
    setFormData({
      location: searchParams.get('location') || '',
      pickupDate: searchParams.get('pickup') || '',
      returnDate: searchParams.get('return') || '',
      carType: searchParams.get('type') || ''
    });
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (formData.location) params.append('location', formData.location);
    if (formData.pickupDate) params.append('pickup', formData.pickupDate);
    if (formData.returnDate) params.append('return', formData.returnDate);
    if (formData.carType) params.append('type', formData.carType);

    navigate(`/cars?${params.toString()}`);
  };

  const locations = [
    { id: 'bkk', name: t('searchForm.locations.bkk') },
    { id: 'cnx', name: t('searchForm.locations.cnx') },
    { id: 'hkt', name: t('searchForm.locations.hkt') },
    { id: 'pty', name: t('searchForm.locations.pty') },
    { id: 'hhq', name: t('searchForm.locations.hhq') },
    { id: 'kbv', name: t('searchForm.locations.kbv') },
  ];

  const carTypes = [
    { id: '', name: t('searchForm.carTypes.all') },
    { id: 'sedan', name: t('searchForm.carTypes.sedan') },
    { id: 'suv', name: t('searchForm.carTypes.suv') },
    { id: 'van', name: t('searchForm.carTypes.van') },
    { id: 'pickup', name: t('searchForm.carTypes.pickup') },
    { id: 'luxury', name: t('searchForm.carTypes.luxury') },
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white rounded-lg shadow-md ${isCompact ? 'p-4' : 'p-6'}`}
    >
      <div className={`grid gap-4 ${isCompact ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5' : 'grid-cols-1 md:grid-cols-4'}`}>
        {/* Location */}
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">{t('searchForm.labels.pickupLocation')}</label>
          <div className="relative">
            <select
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full pl-10 py-2 border rounded-md focus:ring focus:ring-orange-300 focus:outline-none"
              required
            >
              <option value="">{t('searchForm.placeholders.selectLocation')}</option>
              {locations.map(location => (
                <option key={location.id} value={location.id}>{location.name}</option>
              ))}
            </select>
            <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-500" />
          </div>
        </div>

        {/* Pickup Date */}
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">{t('searchForm.labels.pickupDate')}</label>
          <div className="relative">
            <input
              type="date"
              name="pickupDate"
              value={formData.pickupDate}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              className="w-full pl-10 py-2 border rounded-md focus:ring focus:ring-orange-300 focus:outline-none"
              required
            />
            <FaCalendarAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-500" />
          </div>
        </div>

        {/* Return Date */}
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">{t('searchForm.labels.returnDate')}</label>
          <div className="relative">
            <input
              type="date"
              name="returnDate"
              value={formData.returnDate}
              onChange={handleChange}
              min={formData.pickupDate || new Date().toISOString().split('T')[0]}
              className="w-full pl-10 py-2 border rounded-md focus:ring focus:ring-orange-300 focus:outline-none"
              required
            />
            <FaCalendarAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-500" />
          </div>
        </div>

        {/* Car Type (only in compact mode) */}
        {isCompact && (
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-1">{t('searchForm.labels.carType')}</label>
            <div className="relative">
              <select
                name="carType"
                value={formData.carType}
                onChange={handleChange}
                className="w-full py-2 px-3 border rounded-md focus:ring focus:ring-orange-300 focus:outline-none"
              >
                {carTypes.map(type => (
                  <option key={type.id} value={type.id}>{type.name}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Search Button */}
        <div className={`${isCompact ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
          <label className="block text-gray-700 text-sm font-medium mb-1 invisible">{t('searchForm.labels.search')}</label>
          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-md font-medium flex justify-center items-center"
          >
            <FaSearch className="mr-2" />
            {t('searchForm.buttons.searchCars')}
          </button>
        </div>
      </div>

      {/* Clear filters (when in compact mode) */}
      {isCompact && (
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setFormData({
              location: '',
              pickupDate: '',
              returnDate: '',
              carType: ''
            })}
            className="text-gray-600 hover:text-orange-600 inline-flex items-center text-sm"
          >
            <FaTimes className="mr-1" />
            {t('searchForm.buttons.clearFilters')}
          </button>
        </div>
      )}
    </form>
  );
};

export default SearchForm;