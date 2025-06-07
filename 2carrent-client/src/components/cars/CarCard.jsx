import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGasPump, FaUsers, FaCog } from 'react-icons/fa';
import { getCarImage } from '../../data/mockImg';
import { getCarSpecifications } from '../../data/CarDetail';

const CarCard = ({ car, viewMode }) => {
  // แปลงข้อมูลจาก API เป็นรูปแบบที่ใช้แสดงผล
  const carData = {
    id: car.car_model_id,
    name: car.car_model_name,
    image: getCarImage(car.car_model_id), // ใช้ mock image ตาม car_model_id
    price: parseFloat(car.price_per_day),
    type: car.category_name || 'รถยนต์', // fallback เป็น 'รถยนต์' ถ้าไม่มี category_name
    is_active: car.is_active === 1,
    created_at: new Date(car.created_at)
  };

  // ดึงข้อมูล specifications ของรถ
  const specs = getCarSpecifications(car.car_model_id);

  // ถ้า viewMode เป็น list ให้แสดงแบบเต็มความกว้าง
  const cardClasses = viewMode === 'list'
    ? "flex flex-row items-center bg-white rounded-lg shadow-md overflow-hidden border-b border-gray-100 hover:shadow-lg transition-shadow duration-200"
    : "bg-white rounded-lg shadow-md overflow-hidden";

  const imageClasses = viewMode === 'list'
    ? "w-32 h-24 object-contain rounded-l-lg"
    : "w-full h-48 object-contain";

  const contentClasses = viewMode === 'list'
    ? "flex-1 p-4 flex flex-col justify-between"
    : "p-4";

  return (
    <motion.div
      className={cardClasses}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
    >
      {/* Car Image with Hover Effect */}
      <motion.div className={`relative overflow-hidden ${viewMode === 'list' ? 'md:w-1/4 w-1/3' : ''}`}>
        <motion.img
          src={carData.image}
          alt={carData.name}
          className={imageClasses}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />
        <motion.div
          className="absolute top-2 right-2 bg-orange-600 text-white text-xs px-2 py-1 rounded-full"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          {carData.type}
        </motion.div>
      </motion.div>

      <div className={contentClasses}>
        {/* Car Name */}
        <motion.h3
          className="text-lg font-bold text-gray-800 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {carData.name}
        </motion.h3>

        {/* Car Features */}
        <motion.div
          className="grid grid-cols-2 gap-2 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center text-sm text-gray-600">
            <FaGasPump className="mr-1 text-orange-500" />
            <span>{specs.fuel}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <FaUsers className="mr-1 text-orange-500" />
            <span>{specs.seats} ที่นั่ง</span>
          </div>
          {/* <div className="flex items-center text-sm text-gray-600">
            <FaCog className="mr-1 text-orange-500" />
            <span>{specs.transmission}</span>
          </div> */}
        </motion.div>

        {/* Price and Button */}
        <div className="flex justify-between items-center mt-4">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="text-xl font-bold text-orange-600">{carData.price.toLocaleString()}</span>
            <span className="text-gray-600"> บาท/วัน</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to={`/cars/${carData.id}`}
              className="px-4 py-1.5 text-sm max-w-[100px] sm:px-6 sm:py-2 sm:text-base sm:max-w-none bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-semibold shadow-md transition-all duration-200"
            >
              จองเลย
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default CarCard;