import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { getGuestCars, getCategories, getCarModels} from '../services/api';
import CarCard from '../components/cars/CarCard';
import SearchForm from '../components/cars/SearchForm';
import { FaFilter, FaThLarge, FaList, FaSearch, FaCar, FaSlidersH, FaCheck, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const CarsPage = () => {
  const { t } = useTranslation();
  const [cars, setCars] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    total_pages: 1
  });
  const [filters, setFilters] = useState({
    category_id: '',
    search: '',
    is_active: 1,
    priceRange: [0, 1000000],
    page: 1,
    limit: 10
  });

  useEffect(() => {
    fetchCars();
    fetchCategories();
  }, [filters]);

  const fetchCars = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getCarModels(filters);
      if (response.data.status) {
        const { data, pagination: paginationData } = response.data.response;
        setCars(data);
        setPagination({
          page: paginationData.page,
          limit: paginationData.limit,
          total: paginationData.total,
          total_pages: paginationData.total_pages
        });
      } else {
        setError(t('carListing.error.loadError'));
      }
    } catch (err) {
      console.error('Error fetching cars:', err);
      setError(err.response?.data?.msg || t('carListing.error.fetchError'));
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await getCategories();
      if (response.data.status) {
        setCategories(response.data.response.data);
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const clearAllFilters = () => {
    setFilters({
      category_id: '',
      search: '',
      is_active: 1,
      priceRange: [0, 1000000],
      page: 1,
      limit: 10
    });
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.total_pages) {
      handleFilterChange({ page: newPage });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br pt-20 md:pt-10 from-gray-900 via-black to-orange-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-transparent"></div>

        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-orange-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 bg-orange-600/20 backdrop-blur-sm rounded-full border border-orange-500/30 mb-6">
              <FaCar className="text-orange-400 mr-2 text-sm" />
              <span className="text-orange-200 text-sm font-medium">{t('carListing.hero.badge')}</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              {t('carListing.hero.titlePrefix')}<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">{t('carListing.hero.title')}</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              {t('carListing.hero.subtitle')}
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder={t('carListing.hero.searchPlaceholder')}
                  value={filters.search}
                  onChange={(e) => handleFilterChange({ search: e.target.value })}
                  className="w-full pl-12 pr-4 py-4 text-gray-900 bg-white/95 backdrop-blur-sm rounded-2xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-orange-500 text-lg"
                />
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Controls - Mobile */}
        <div className="md:hidden flex justify-between items-center mb-6">
          <button
            className="flex items-center bg-gradient-to-r from-orange-600 to-orange-700 text-white px-6 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FaSlidersH className="mr-2" />
            {t('carListing.filters.title')}
          </button>

          <div className="flex bg-white rounded-xl shadow-sm border border-gray-300">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-3 rounded-l-xl transition-colors ${viewMode === 'grid' ? 'bg-orange-500 text-white' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <FaThLarge />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-3 rounded-r-xl transition-colors ${viewMode === 'list' ? 'bg-orange-500 text-white' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <FaList />
            </button>
          </div>
        </div>

        {/* Mobile Filters Dropdown */}
        {showFilters && (
          <div className="md:hidden mb-6 p-6 bg-white rounded-2xl shadow-lg border border-gray-200">
            <div className="space-y-6">
              {/* Categories */}
              <div>
                <h3 className="font-bold text-lg mb-3 text-gray-900">{t('carListing.filters.carTypes')}</h3>
                <div className="grid grid-cols-2 gap-3">
                  {categories.map(category => (
                    <label key={category.category_id} className="flex items-center cursor-pointer p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                      <input
                        type="radio"
                        name="category"
                        checked={filters.category_id === category.category_id}
                        onChange={() => handleFilterChange({ category_id: category.category_id })}
                        className="hidden"
                      />
                      <span className={`w-5 h-5 mr-3 border-2 rounded-full flex items-center justify-center transition-colors ${filters.category_id === category.category_id ? 'bg-orange-600 border-orange-600' : 'border-gray-300'}`}>
                        {filters.category_id === category.category_id && <FaCheck className="text-white text-xs" />}
                      </span>
                      <span className="font-medium">{category.category_name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="font-bold text-lg mb-3 text-gray-900">{t('carListing.filters.priceRange')}</h3>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <label className="text-sm text-gray-600 mb-1 block">{t('carListing.filters.minPrice')}</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">฿</span>
                        <input
                          type="number"
                          min="0"
                          max={filters.priceRange[1]}
                          value={filters.priceRange[0]}
                          onChange={(e) => {
                            const value = parseInt(e.target.value);
                            if (!isNaN(value) && value >= 0 && value <= filters.priceRange[1]) {
                              handleFilterChange({ priceRange: [value, filters.priceRange[1]] });
                            }
                          }}
                          className="w-full pl-8 pr-2 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600 mb-1 block">{t('carListing.filters.maxPrice')}</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">฿</span>
                        <input
                          type="number"
                          min={filters.priceRange[0]}
                          max="1000000"
                          value={filters.priceRange[1]}
                          onChange={(e) => {
                            const value = parseInt(e.target.value);
                            if (!isNaN(value) && value >= filters.priceRange[0]) {
                              handleFilterChange({ priceRange: [filters.priceRange[0], value] });
                            }
                          }}
                          className="w-full pl-8 pr-2 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        />
                      </div>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1000000"
                    step="1000"
                    value={filters.priceRange[1]}
                    onChange={(e) => handleFilterChange({ priceRange: [filters.priceRange[0], parseInt(e.target.value)] })}
                    className="w-full accent-orange-600"
                  />
                  <p className="mt-2 text-center text-sm text-gray-500">{t('carListing.filters.pricePerDay')}</p>
                </div>
              </div>
            </div>

            <button
              onClick={clearAllFilters}
              className="mt-4 w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-300 transition-colors"
            >
              {t('carListing.filters.clearAll')}
            </button>
          </div>
        )}

        {/* Desktop Layout */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden md:block w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden sticky top-8">
              <div className="p-6 bg-gradient-to-r from-orange-50 to-white border-b border-gray-200">
                <h3 className="font-bold text-xl text-gray-900 flex items-center">
                  <FaSlidersH className="mr-3 text-orange-600" />
                  {t('carListing.filters.title')}
                </h3>
              </div>

              <div className="p-6 space-y-8">
                {/* Categories */}
                <div>
                  <h4 className="font-semibold text-lg mb-4 text-gray-900">{t('carListing.filters.carTypes')}</h4>
                  <div className="space-y-3">
                    {categories.map(category => (
                      <label key={category.category_id} className="flex items-center cursor-pointer p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-200 group">
                        <input
                          type="radio"
                          name="category"
                          checked={filters.category_id === category.category_id}
                          onChange={() => handleFilterChange({ category_id: category.category_id })}
                          className="hidden"
                        />
                        <span className={`w-5 h-5 mr-3 border-2 rounded-full flex items-center justify-center transition-all duration-200 ${filters.category_id === category.category_id ? 'bg-orange-600 border-orange-600 scale-110' : 'border-gray-300 group-hover:border-orange-400'}`}>
                          {filters.category_id === category.category_id && <FaCheck className="text-white text-xs" />}
                        </span>
                        <span className="font-medium text-gray-700 group-hover:text-gray-900">{category.category_name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h4 className="font-semibold text-lg mb-4 text-gray-900">{t('carListing.filters.priceRange')}</h4>
                  <div className="bg-gradient-to-r from-gray-50 to-orange-50 p-5 rounded-xl">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">{t('carListing.filters.minPrice')}</label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">฿</span>
                          <input
                            type="number"
                            min="0"
                            max={filters.priceRange[1]}
                            value={filters.priceRange[0]}
                            onChange={(e) => {
                              const value = parseInt(e.target.value);
                              if (!isNaN(value) && value >= 0 && value <= filters.priceRange[1]) {
                                handleFilterChange({ priceRange: [value, filters.priceRange[1]] });
                              }
                            }}
                            className="w-full pl-8 pr-2 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">{t('carListing.filters.maxPrice')}</label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">฿</span>
                          <input
                            type="number"
                            min={filters.priceRange[0]}
                            max="1000000"
                            value={filters.priceRange[1]}
                            onChange={(e) => {
                              const value = parseInt(e.target.value);
                              if (!isNaN(value) && value >= filters.priceRange[0]) {
                                handleFilterChange({ priceRange: [filters.priceRange[0], value] });
                              }
                            }}
                            className="w-full pl-8 pr-2 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                          />
                        </div>
                      </div>
                    </div>

                    <input
                      type="range"
                      min="0"
                      max="1000000"
                      step="1000"
                      value={filters.priceRange[1]}
                      onChange={(e) => handleFilterChange({ priceRange: [filters.priceRange[0], parseInt(e.target.value)] })}
                      className="w-full accent-orange-600 h-2 rounded-lg"
                    />
                    <div className="mt-3 text-center">
                      <span className="text-sm text-gray-600">{t('carListing.filters.pricePerDay')}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-200">
                <button
                  onClick={clearAllFilters}
                  className="w-full bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105"
                >
                  {t('carListing.filters.clearAll')}
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Top Controls - Desktop */}
            <div className="hidden md:flex justify-between items-center mb-8 bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
              <div className="flex items-center gap-4">
                <span className="text-gray-600 font-medium">
                  {t('carListing.results.showing')} <span className="font-bold text-orange-600">{cars.length}</span> {t('carListing.results.items')}
                </span>
                {(filters.category_id || filters.search) && (
                  <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-medium">
                    {t('carListing.filters.filtered')}
                  </span>
                )}
              </div>

              <div className="flex bg-white rounded-xl shadow-sm border border-gray-300">
          <button
            onClick={() => setViewMode('grid')}
                  className={`p-3 rounded-l-xl transition-all duration-200 ${viewMode === 'grid' ? 'bg-orange-500 text-white shadow-md' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
          >
                  <FaThLarge />
          </button>
          <button
            onClick={() => setViewMode('list')}
                  className={`p-3 rounded-r-xl transition-all duration-200 ${viewMode === 'list' ? 'bg-orange-500 text-white shadow-md' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
          >
                  <FaList />
          </button>
        </div>
      </div>

            {/* Loading State */}
            {loading && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, index) => (
                  <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden animate-pulse">
                    <div className="h-48 bg-gray-300"></div>
                    <div className="p-6">
                      <div className="h-4 bg-gray-300 rounded mb-2"></div>
                      <div className="h-4 bg-gray-300 rounded w-3/4 mb-4"></div>
                      <div className="h-6 bg-gray-300 rounded w-1/2"></div>
                    </div>
        </div>
                ))}
        </div>
            )}

            {/* Car Listings */}
            {!loading && cars.length > 0 && (
              <>
                <div className={viewMode === 'grid'
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "space-y-6"
                }>
                  {cars.map(car => (
                    <CarCard key={car.car_id} car={car} viewMode={viewMode} />
                  ))}
                </div>

                {/* Pagination Controls */}
                <div className="mt-8 flex justify-center items-center space-x-2">
                  <button
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1}
                    className={`p-2 rounded-lg ${
                      pagination.page === 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white text-gray-700 hover:bg-orange-50 hover:text-orange-600 border border-gray-200'
                    }`}
                  >
                    <FaChevronLeft />
                  </button>

                  {[...Array(pagination.total_pages)].map((_, index) => {
                    const pageNumber = index + 1;
                    // Show first page, last page, current page, and pages around current page
                    if (
                      pageNumber === 1 ||
                      pageNumber === pagination.total_pages ||
                      (pageNumber >= pagination.page - 1 && pageNumber <= pagination.page + 1)
                    ) {
                      return (
                        <button
                          key={pageNumber}
                          onClick={() => handlePageChange(pageNumber)}
                          className={`px-4 py-2 rounded-lg ${
                            pagination.page === pageNumber
                              ? 'bg-orange-600 text-white'
                              : 'bg-white text-gray-700 hover:bg-orange-50 hover:text-orange-600 border border-gray-200'
                          }`}
                        >
                          {pageNumber}
                        </button>
                      );
                    } else if (
                      pageNumber === pagination.page - 2 ||
                      pageNumber === pagination.page + 2
                    ) {
                      return <span key={pageNumber} className="px-2">...</span>;
                    }
                    return null;
                  })}

                  <button
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page === pagination.total_pages}
                    className={`p-2 rounded-lg ${
                      pagination.page === pagination.total_pages
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white text-gray-700 hover:bg-orange-50 hover:text-orange-600 border border-gray-200'
                    }`}
                  >
                    <FaChevronRight />
                  </button>
                </div>

                {/* Pagination Info */}
                <div className="mt-4 text-center text-gray-600 text-sm">
                  {t('carListing.results.showing')} {((pagination.page - 1) * pagination.limit) + 1} - {Math.min(pagination.page * pagination.limit, pagination.total)} {t('carListing.pagination.of')} {pagination.total} {t('carListing.results.items')}
                </div>
              </>
            )}

            {/* No Results */}
            {!loading && cars.length === 0 && (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12 text-center">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FaCar className="text-4xl text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('carListing.results.noResults')}</h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  {t('carListing.results.noResultsDesc')}
                </p>
                <button
                  onClick={clearAllFilters}
                  className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  {t('carListing.filters.clearAll')}
                </button>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12 text-center">
                <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FaCar className="text-4xl text-red-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('carListing.error.title')}</h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  {error}
                </p>
                <button
                  onClick={fetchCars}
                  className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  {t('carListing.results.tryAgain')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarsPage; 