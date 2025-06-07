import { useEffect, useState } from 'react';
import { FaArrowRight, FaStar, FaRegClock } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import CarCard from '../cars/CarCard';
import Button from '../common/Button';
import { useCars } from '../../hooks/useCars';

const FeaturedCars = () => {
  const [featuredCars, setFeaturedCars] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const { getFeaturedCars } = useCars();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCars = async () => {
      setIsLoading(true);
      try {
        // สมมติว่า getFeaturedCars จะเรียก API จริง แต่ตอนนี้เราจะใช้ข้อมูลจำลอง
        const cars = await getFeaturedCars(activeFilter);
        setFeaturedCars(cars);
      } catch (error) {
        console.error('Error fetching featured cars:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCars();
  }, [activeFilter, getFeaturedCars]);

  const filters = [
    { id: 'all', name: 'ทั้งหมด' },
    { id: 'sedan', name: 'รถเก๋ง' },
    { id: 'suv', name: 'SUV' },
    { id: 'van', name: 'รถตู้' },
    { id: 'luxury', name: 'รถหรู' },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gradient-to-b from-white to-gray-50">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-3 relative inline-block">
          <span className="relative z-10">รถเช่า<span className="text-orange-600">ยอดนิยม</span></span>
          <span className="absolute -bottom-2 left-0 right-0 h-1 bg-orange-500 opacity-70 transform -skew-x-12"></span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          รถยนต์คุณภาพสูงที่ได้รับการคัดสรรเพื่อประสบการณ์การขับขี่ที่เหนือระดับ
        </p>
      </div>

      {/* Filter buttons in curved container */}
      <div className="relative mb-12">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-50 to-gray-50 rounded-xl shadow-sm -z-10"></div>
        <div className="flex flex-wrap justify-center gap-3 py-5 px-4 rounded-xl">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-2.5 rounded-full transition-all duration-300 font-medium ${
                activeFilter === filter.id
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md transform scale-105'
                  : 'bg-white border border-gray-200 hover:border-orange-300 hover:shadow text-gray-700 hover:text-orange-600'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile view for all cars link */}
      <div className="md:hidden flex justify-center mb-8">
        <Link to="/cars" className="text-orange-600 hover:text-orange-700 font-medium flex items-center">
          ดูรถทั้งหมด <FaArrowRight className="ml-2" />
        </Link>
      </div>

      {/* Featured badge */}
      <div className="relative">
        <div className="hidden md:flex absolute -top-6 right-0 items-center text-orange-600">
          <FaStar className="mr-2" />
          <Link to="/cars" className="font-medium flex items-center hover:text-orange-700 transition-colors">
            ดูรถทั้งหมด <FaArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Cars grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-5 animate-pulse overflow-hidden">
                <div className="h-52 bg-gray-200 mb-4 rounded-lg"></div>
                <div className="h-6 bg-gray-200 w-3/4 mb-3 rounded"></div>
                <div className="h-5 bg-gray-200 w-1/2 mb-4 rounded"></div>
                <div className="flex justify-between items-center">
                  <div className="h-7 bg-gray-200 w-1/3 rounded"></div>
                  <div className="h-10 bg-gray-200 w-1/3 rounded-lg"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map(car => (
              <div key={car.id} className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <CarCard car={car} />
                <div className="p-2 bg-gradient-to-r from-orange-50 to-white flex justify-between items-center text-sm">
                  <div className="flex items-center text-gray-600">
                    <FaRegClock className="mr-1" />
                    <span>พร้อมให้บริการทันที</span>
                  </div>
                  <div className="text-orange-600 font-medium">ยอดนิยม</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-14 text-center">
        <Button
          as="link"
          to="/cars"
          variant="primary"
          size="lg"
          className="px-8 py-3 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
        >
          ค้นหารถเช่าเพิ่มเติม
        </Button>
      </div>
    </section>
  );
};

export default FeaturedCars;