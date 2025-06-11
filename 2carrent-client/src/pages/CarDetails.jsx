import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  getCarModelById,
  getConditionsIncluded,
  getConditionsNotIncluded,
} from "../services/api";
import { getCarGalleryImages } from "../data/mockImg";
import { getCarSpecifications } from "../data/CarDetail";
import {
  FaGasPump,
  FaUsers,
  FaCog,
  FaSuitcase,
  FaCalendarAlt,
  FaCheck,
  FaTimes,
  FaStar,
  FaShieldAlt,
  FaCar,
  FaArrowLeft,
  FaHeart,
  FaShare,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaRoad,
  FaEye,
  FaChevronLeft,
  FaChevronRight,
  FaPlay,
  FaMapMarkerAlt,
  FaWifi,
  FaSnowflake,
  FaMusic,
  FaBluetooth,
} from "react-icons/fa";

const CarDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("09:00");
  const [returnDate, setReturnDate] = useState("");
  const [returnTime, setReturnTime] = useState("17:00");
  const [selectedBranch, setSelectedBranch] = useState("");
  const [totalDays, setTotalDays] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [includedConditions, setIncludedConditions] = useState([]);
  const [notIncludedConditions, setNotIncludedConditions] = useState([]);

  // Add branches data
  const branches = [
    {
      id: "suvarnabhumi",
      name: "สาขาสุวรรณภูมิ",
      address: "จ.สมุทรปราการ",
    },
    {
      id: "donmueang",
      name: "สาขาดอนเมือง",
      address: "กรุงเทพฯ",
    },
    {
      id: "hatyai",
      name: "สาขาหาดใหญ่",
      address: "จ.สงขลา",
    },
  ];

  useEffect(() => {
    const fetchCarDetails = async () => {
      try {
        setLoading(true);
        setError(null);

        // Mock data for Toyota Cross 2023 (ID: 99)
        if (id === "99") {
          const mockCar = {
            id: 99,
            name: "Toyota Corolla Cross 2023",
            type: "รถยนต์อเนกประสงค์ (SUV)",
            price: 2500,
            discount: 2500,
            discountPercent: 6,
            description:
              "Toyota Corolla Cross 2023 รุ่น Hybrid 1.8L ระบบขับเคลื่อน 2 ล้อ (2WD) สีขาวมุก เกียร์อัตโนมัติ CVT พร้อมระบบความปลอดภัย Toyota Safety Sense 2.0",
            images: [
              "/cross.jpg",
              // 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
              // 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
              // 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
            ],
            features: [
              { icon: FaMusic, text: "เครื่องเสียง 9 ลำโพง JBL Premium" },
              { icon: FaEye, text: "จอทัชสกรีน 9 นิ้ว" },
              { icon: FaEye, text: "กล้องมองหลัง 360 องศา" },
              { icon: FaMapMarkerAlt, text: "GPS Navigation" },
              { icon: FaCar, text: "เบาะหนังเทียม" },
              { icon: FaCog, text: "พวงมาลัยไฟฟ้า" },
              { icon: FaShieldAlt, text: "ระบบเบรก ABS, EBD, BA" },
              { icon: FaShieldAlt, text: "ถุงลมนิรภัย 7 จุด" },
              { icon: FaCar, text: "ระบบควบคุมการทรงตัว VSC" },
              { icon: FaEye, text: "เซ็นเซอร์จอดรถ 8 จุด" },
              { icon: FaCar, text: "ไฟ LED หน้า-หลัง" },
              { icon: FaSnowflake, text: "ปรับอากาศอัตโนมัติ 2 โซน" },
              { icon: FaWifi, text: "WiFi Hotspot" },
              { icon: FaBluetooth, text: "Bluetooth" },
            ],
            includes: [
              "ประกันภัยชั้น 1 เต็มวงเงิน",
              "บริการช่วยเหลือฉุกเฉิน 24 ชม.",
              "ไม่จำกัดระยะทาง",
              "ผู้ขับรถมืออาชีพ (เสริม)",
              "เติมน้ำมันฟรี (เสริม)",
              "ทำความสะอาดรถฟรี",
              "ส่งรถถึงที่ (พื้นที่กรุงเทพฯ)",
              "รถสำรอง (กรณีรถเสีย)",
            ],
            notIncludes: [
              "ค่าน้ำมันเชื้อเพลิง",
              "ค่าทางด่วน/ผ่านทาง",
              "ค่าที่จอดรถในสถานที่ต่างๆ",
              "ค่าใช้จ่ายส่วนตัว",
              "ค่าปรับในกรณีผิดกฎจราจร",
            ],
            seller: {
              name: "2CARRENT สาขากรุงเทพ",
              phone: "099-185-2000",
              email: "bangkok@2carrent.com",
              verified: true,
              responseTime: "< 1 ชั่วโมง",
              rating: 4.9,
              totalCars: 125,
            },
            specifications: {
              เครื่องยนต์: "Hybrid 1.8L 4 สูบ DOHC 16 วาล์ว",
              กำลังสูงสุด: "122 แรงม้า",
              แรงบิดสูงสุด: "142 นิวตัน-เมตร",
              ระบบขับเคลื่อน: "2 ล้อ (2WD)",
              เกียร์: "CVT",
              สิ้นเปลืองน้ำมัน: "23.3 กม./ลิตร",
              ความจุถังน้ำมัน: "43 ลิตร",
              น้ำหนักรถ: "1,410 กิโลกรัม",
              ขนาดรถ: "4,460 x 1,825 x 1,620 มม.",
              ความจุแบตเตอรี่: "1.31 kWh",
              ระยะทางวิ่ง: "1,000+ กม.",
              เวลาในการชาร์จ: "ไม่ต้องชาร์จ (Self-charging)",
            },
            rating: 4.8,
            reviewCount: 128,
            location: "กรุงเทพมหานคร",
            fuel: "Hybrid (ไฟฟ้า + เบนซิน)",
            seats: 5,
            is_active: true,
            created_at: new Date().toLocaleDateString("th-TH", {
              year: "numeric",
              month: "long",
              day: "numeric",
            }),
          };
          setCar(mockCar);
          setLoading(false);
          return;
        }

        // Original API call for other IDs
        const response = await getCarModelById(id);

        if (response.data.status) {
          const carData = response.data.data;
          // ดึงข้อมูล specifications ของรถ
          const specs = getCarSpecifications(carData.car_model_id);

          // แปลงข้อมูลจาก API เป็นรูปแบบที่ใช้แสดงผล
          const formattedCar = {
            id: carData.car_model_id,
            name: carData.car_model_name,
            type: "รถยนต์",
            price: parseFloat(carData.price_per_day),
            description: carData.car_model_name,
            images: getCarGalleryImages(carData.car_model_id),
            features: specs.features.map((feature) => ({
              icon: getFeatureIcon(feature),
              text: feature,
            })),
            
            seller: {
              name: "2CARRENT สาขากรุงเทพ",
              phone: "099-185-2000",
              email: "bangkok@2carrent.com",
              verified: true,
              responseTime: "< 1 ชั่วโมง",
              rating: 4.9,
              totalCars: 125,
            },
            specifications: {
              เครื่องยนต์: specs.engine,
              กำลังสูงสุด: specs.power,
              แรงบิดสูงสุด: specs.torque,
              ระบบขับเคลื่อน: specs.drivetrain,
              เกียร์: specs.transmission,
              สิ้นเปลืองน้ำมัน: specs.fuelConsumption,
              ความจุถังน้ำมัน: specs.fuelTank,
              น้ำหนักรถ: specs.weight,
              ขนาดรถ: specs.dimensions,
              ...(specs.batteryCapacity && {
                ความจุแบตเตอรี่: specs.batteryCapacity,
                ระยะทางวิ่ง: specs.range,
                เวลาในการชาร์จ: specs.chargingTime,
              }),
            },
            rating: 4.8,
            reviewCount: 128,
            location: "กรุงเทพมหานคร",
            fuel: specs.fuel,
            seats: specs.seats,
            is_active: carData.is_active === 1,
            created_at: new Date(carData.created_at).toLocaleDateString(
              "th-TH",
              {
                year: "numeric",
                month: "long",
                day: "numeric",
              }
            ),
          };
          setCar(formattedCar);
        } else {
          setError("ไม่พบข้อมูลรถ");
        }
      } catch (err) {
        console.error("Error fetching car details:", err);
        setError(
          err.response?.data?.message || "เกิดข้อผิดพลาดในการดึงข้อมูลรถ"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCarDetails();
  }, [id]);

  useEffect(() => {
    // คำนวณจำนวนวันเมื่อวันที่หรือเวลาเปลี่ยน
    if (pickupDate && returnDate && pickupTime && returnTime) {
      const start = new Date(`${pickupDate}T${pickupTime}`);
      const end = new Date(`${returnDate}T${returnTime}`);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setTotalDays(diffDays || 1);
    }
  }, [pickupDate, returnDate, pickupTime, returnTime]);

  useEffect(() => {
    // ดึงข้อมูลเงื่อนไขที่รวมในบริการ
    const fetchIncludedConditions = async () => {
  try {
    const response = await getConditionsIncluded();
    console.log('included:', response);
    setIncludedConditions(response.data.data);
  } catch (error) {
    console.error('Error fetching included conditions:', error);
  }
};


    // ดึงข้อมูลเงื่อนไขที่ไม่ได้รวมในบริการ
    const fetchNotIncludedConditions = async () => {
      try {
        const response = await getConditionsNotIncluded();
        setNotIncludedConditions(response.data.data);
      } catch (error) {
        console.error("Error fetching not included conditions:", error);
      }
    };

    fetchIncludedConditions();
    fetchNotIncludedConditions();
  }, []);

  const handleBooking = () => {
    if (
      !pickupDate ||
      !returnDate ||
      !pickupTime ||
      !returnTime ||
      !selectedBranch
    ) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }

    navigate(`/booking/${id}`, {
      state: {
        carName: car.name,
        carPrice: car.discount || car.price,
        pickupDate,
        pickupTime,
        returnDate,
        returnTime,
        selectedBranch,
        totalDays,
      },
    });
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const shareItem = () => {
    if (navigator.share) {
      navigator.share({
        title: car.name,
        text: car.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("ลิงก์ถูกคัดลอกแล้ว!");
    }
  };

  const nextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % car.images.length);
  };

  const prevImage = () => {
    setSelectedImageIndex(
      (prev) => (prev - 1 + car.images.length) % car.images.length
    );
  };

  const loadingVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  };

  // Helper function to get icon for each feature
  const getFeatureIcon = (feature) => {
    if (feature.includes("เครื่องเสียง")) return FaMusic;
    if (feature.includes("จอทัชสกรีน")) return FaEye;
    if (feature.includes("กล้องมองหลัง")) return FaEye;
    if (feature.includes("GPS")) return FaMapMarkerAlt;
    if (feature.includes("เบาะ")) return FaCar;
    if (feature.includes("พวงมาลัย")) return FaCog;
    if (feature.includes("เบรก")) return FaShieldAlt;
    if (feature.includes("ถุงลม")) return FaShieldAlt;
    if (feature.includes("ควบคุมการทรงตัว")) return FaCar;
    if (feature.includes("เซ็นเซอร์")) return FaEye;
    if (feature.includes("ไฟ")) return FaCar;
    if (feature.includes("ปรับอากาศ")) return FaSnowflake;
    if (feature.includes("WiFi")) return FaWifi;
    if (feature.includes("Bluetooth")) return FaBluetooth;
    return FaCar; // default icon
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          className="text-center max-w-md mx-auto px-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCar className="text-4xl text-red-500" />
          </div>
          <h1 className="text-3xl font-bold mb-4 text-gray-900">
            เกิดข้อผิดพลาด
          </h1>
          <p className="mb-8 text-gray-600 leading-relaxed">{error}</p>
          <motion.button
            onClick={() => navigate("/cars")}
            className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            กลับไปหน้ารายการรถ
          </motion.button>
        </motion.div>
      </div>
    );
  }

  if (loading) {
    return (
      <motion.div
        className="min-h-screen bg-gray-50"
        variants={loadingVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            className="animate-pulse"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {/* Header Skeleton */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-gray-300 rounded-full mr-4"></div>
                <div className="h-8 w-32 bg-gray-300 rounded"></div>
              </div>
              <div className="flex gap-3">
                <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
              </div>
            </div>

            {/* Title Skeleton */}
            <div className="mb-8">
              <div className="h-10 w-96 bg-gray-300 rounded mb-4"></div>
              <div className="h-6 w-full bg-gray-300 rounded mb-2"></div>
              <div className="h-6 w-3/4 bg-gray-300 rounded"></div>
            </div>

            {/* Image Gallery Skeleton */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8 h-96">
              <div className="lg:col-span-3 bg-gray-300 rounded-2xl"></div>
              <div className="grid grid-cols-4 lg:grid-cols-1 gap-2">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="h-20 lg:h-24 bg-gray-300 rounded-lg"
                  ></div>
                ))}
              </div>
            </div>

            {/* Content Skeleton */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl p-6 shadow-lg">
                    <div className="h-6 w-48 bg-gray-300 rounded mb-4"></div>
                    <div className="space-y-3">
                      <div className="h-4 bg-gray-300 rounded"></div>
                      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg h-96"></div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          className="text-center max-w-md mx-auto px-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCar className="text-4xl text-gray-400" />
          </div>
          <h1 className="text-3xl font-bold mb-4 text-gray-900">
            ไม่พบข้อมูลรถ
          </h1>
          <p className="mb-8 text-gray-600 leading-relaxed">
            ขออภัย เราไม่พบข้อมูลรถที่คุณกำลังค้นหา กรุณาลองค้นหารถอื่นแทน
          </p>
          <motion.button
            onClick={() => navigate("/cars")}
            className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            กลับไปหน้ารายการรถ
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Navigation */}
        <motion.div
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors duration-200 bg-white px-4 py-2 rounded-xl shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaArrowLeft className="mr-2" />
            <span className="font-medium">กลับ</span>
          </motion.button>

          <div className="flex items-center gap-3">
            <motion.button
              onClick={shareItem}
              className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaShare className="text-gray-600 group-hover:text-orange-500 transition-colors duration-200" />
            </motion.button>
            <motion.button
              onClick={toggleFavorite}
              className={`p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ${
                isFavorite
                  ? "bg-red-500 text-white"
                  : "bg-white text-gray-600 hover:text-red-500"
              }`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaHeart />
            </motion.button>
          </div>
        </motion.div>

        {/* Car Title and Info */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="mb-6 lg:mb-0">
                <div className="flex items-center flex-wrap gap-3 mb-4">
                  <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">
                    {car.name}
                  </h1>
                  <span className="bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm px-4 py-2 rounded-full font-medium">
                    {car.type}
                  </span>
                  {car.seller.verified && (
                    <span className="bg-green-100 text-green-600 text-sm px-3 py-1 rounded-full font-medium flex items-center">
                      <FaShieldAlt className="mr-1 text-xs" />
                      ยืนยันแล้ว
                    </span>
                  )}
                </div>

                <div className="flex items-center flex-wrap gap-6 mb-4">
                  <div className="flex items-center">
                    <div className="flex items-center mr-3">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`text-lg ${
                            i < Math.floor(car.rating)
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-gray-600 font-medium">
                      ({car.rating}) • {car.reviewCount} รีวิว
                    </span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FaMapMarkerAlt className="mr-2 text-orange-500" />
                    <span>{car.location}</span>
                  </div>
                </div>

                <p className="text-lg text-gray-600 leading-relaxed max-w-4xl">
                  {car.description}
                </p>
              </div>

              {/* Price Display */}
              <div className="text-right bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl">
                {car.discount ? (
                  <div>
                    <div className="flex items-center justify-end mb-2">
                      <span className="text-xl text-gray-400 line-through mr-3">
                        ฿{car.price.toLocaleString()}
                      </span>
                      <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full font-semibold">
                        -{car.discountPercent}%
                      </span>
                    </div>
                    <div className="text-4xl font-bold text-orange-600 mb-1">
                      ฿{car.discount.toLocaleString()}
                    </div>
                    <div className="text-gray-500">ต่อวัน</div>
                    <div className="text-sm text-green-600 font-medium mt-2">
                      ประหยัด ฿{(car.price - car.discount).toLocaleString()}
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="text-4xl font-bold text-orange-600 mb-1">
                      ฿{car.price.toLocaleString()}
                    </div>
                    <div className="text-gray-500">ต่อวัน</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Image Gallery */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main Image */}
            <div className="lg:col-span-3 relative group">
              <motion.div
                className="relative h-[400px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl bg-gray-100"
                layoutId="main-image"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={car.images[selectedImageIndex]}
                  alt={car.name}
                  className="w-full h-full object-contain transition-all duration-700 ease-in-out"
                />

                {/* Image Navigation */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={prevImage}
                    className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/90 text-gray-800 p-4 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110 shadow-lg"
                  >
                    <FaChevronLeft className="text-xl" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white/90 text-gray-800 p-4 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110 shadow-lg"
                  >
                    <FaChevronRight className="text-xl" />
                  </button>

                  {/* Image Counter */}
                  <div className="absolute bottom-6 right-6 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
                    {selectedImageIndex + 1} / {car.images.length}
                  </div>

                  {/* Full Screen Button */}
                  <button
                    onClick={() => setShowImageModal(true)}
                    className="absolute top-6 right-6 bg-black/70 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black hover:scale-110 backdrop-blur-sm"
                  >
                    <FaEye className="text-xl" />
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 lg:grid-cols-1 gap-3">
              {car.images.map((image, index) => (
                <motion.button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative h-24 lg:h-28 rounded-2xl overflow-hidden group/thumb ${
                    selectedImageIndex === index
                      ? "ring-4 ring-orange-500 ring-offset-2"
                      : "hover:ring-2 hover:ring-orange-300 ring-offset-2"
                  } transition-all duration-300`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img
                    src={image}
                    alt={`${car.name} ${index + 1}`}
                    className="w-full h-full object-contain"
                  />
                  <div
                    className={`absolute inset-0 transition-colors duration-300 ${
                      selectedImageIndex === index
                        ? "bg-orange-500/30"
                        : "bg-black/0 group-hover/thumb:bg-black/20"
                    }`}
                  />
                  {selectedImageIndex === index && (
                    <div className="absolute inset-0 bg-gradient-to-t from-orange-500/50 to-transparent" />
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Car Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Specs */}
            <motion.div
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-900 flex items-center">
                <FaCog className="mr-3 text-orange-500" />
                ข้อมูลรถ
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="text-center p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                  <FaGasPump className="text-orange-500 text-2xl mb-3 mx-auto" />
                  <div className="text-sm text-gray-500 mb-1">เชื้อเพลิง</div>
                  <div className="font-semibold text-gray-900">{car.fuel}</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                  <FaUsers className="text-orange-500 text-2xl mb-3 mx-auto" />
                  <div className="text-sm text-gray-500 mb-1">ที่นั่ง</div>
                  <div className="font-semibold text-gray-900">
                    {car.seats} ที่นั่ง
                  </div>
                </div>
              </div>

              {/* Detailed Specifications */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-900">
                  รายละเอียดเทคนิค
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(car.specifications).map(
                    ([key, value], index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                      >
                        <span className="text-gray-600">{key}:</span>
                        <span className="font-medium text-gray-900">
                          {value}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </motion.div>

            {/* Features */}
            <motion.div
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-900 flex items-center">
                <FaCheck className="mr-3 text-green-500" />
                อุปกรณ์และฟีเจอร์
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {car.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-lg hover:scale-105 transition-all duration-300 group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <div className="bg-orange-100 p-2 rounded-lg mr-4 group-hover:bg-orange-200 transition-colors duration-200">
                      <feature.icon className="text-orange-600 text-lg" />
                    </div>
                    <span className="text-gray-700 font-medium">
                      {feature.text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Rental Policy */}
            <motion.div
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-900 flex items-center">
                <FaShieldAlt className="mr-3 text-blue-500" />
                เงื่อนไขการเช่า
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
                  <h3 className="font-bold text-green-700 mb-4 flex items-center text-lg">
                    <FaCheck className="mr-2" /> รวมในราคาเช่า
                  </h3>
                  <div className="space-y-3">
                    {includedConditions.length > 0 ? (
                      includedConditions.map((item, index) => (
                        <motion.div
                          key={item.id || index}
                          className="flex items-start"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <span className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                          <span className="text-gray-700">
                            {item.item || item}
                          </span>
                        </motion.div>
                      ))
                    ) : (
                      <div className="text-gray-400">-</div>
                    )}
                  </div>
                </div>
                <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-xl">
                  <h3 className="font-bold text-red-700 mb-4 flex items-center text-lg">
                    <FaTimes className="mr-2" /> ไม่รวมในราคาเช่า
                  </h3>
                  <div className="space-y-3">
                    {notIncludedConditions.length > 0 ? (
                      notIncludedConditions.map((item, index) => (
                        <motion.div
                          key={item.id || index}
                          className="flex items-start"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <span className="w-2 h-2 bg-red-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                          <span className="text-gray-700">
                            {item.item || item}
                          </span>
                        </motion.div>
                      ))
                    ) : (
                      <div className="text-gray-400">-</div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Seller Information */}
            <motion.div
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-900 flex items-center">
                <FaCar className="mr-3 text-purple-500" />
                ข้อมูลผู้ให้เช่า
              </h2>
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="flex items-center mb-3">
                      <h3 className="text-xl font-semibold text-gray-900 mr-3">
                        {car.seller.name}
                      </h3>
                      {car.seller.verified && (
                        <div className="flex items-center bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-medium">
                          <FaShieldAlt className="mr-1" />
                          ยืนยันแล้ว
                        </div>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-600">
                      <div className="flex items-center">
                        <FaPhone className="mr-2 text-orange-500" />
                        <span>{car.seller.phone}</span>
                      </div>
                      <div className="flex items-center">
                        <FaEnvelope className="mr-2 text-orange-500" />
                        <span>{car.seller.email}</span>
                      </div>
                      <div className="flex items-center">
                        <FaClock className="mr-2 text-orange-500" />
                        <span>ตอบกลับ {car.seller.responseTime}</span>
                      </div>
                      <div className="flex items-center">
                        <FaCar className="mr-2 text-orange-500" />
                        <span>{car.seller.totalCars} คันในระบบ</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`text-lg ${
                            i < Math.floor(car.seller.rating)
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {car.seller.rating}
                    </div>
                    <div className="text-sm text-gray-600">คะแนนร้านค้า</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.button
                    className="flex-1 bg-gradient-to-r from-orange-600 to-orange-700 text-white px-6 py-3 rounded-xl font-semibold hover:from-orange-700 hover:to-orange-800 transition-all duration-300 flex items-center justify-center"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <FaPhone className="mr-2" />
                    ติดต่อผู้ให้เช่า
                  </motion.button>
                  <motion.button
                    className="flex-1 border-2 border-orange-600 text-orange-600 px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 hover:text-white transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    ดูรถอื่นๆ
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Booking Card */}
          <div>
            <motion.div
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 sticky top-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  จองรถคันนี้
                </h2>
                <FaClock className="text-orange-500 text-xl" />
              </div>

              {/* Price Summary */}
              <div className="mb-8 p-6 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl border border-orange-200">
                {car.discount ? (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xl text-gray-500 line-through">
                        ฿{car.price.toLocaleString()}
                      </span>
                      <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full font-semibold">
                        ประหยัด ฿{(car.price - car.discount).toLocaleString()}
                      </span>
                    </div>
                    <div className="text-3xl font-bold text-orange-600 mb-1">
                      ฿{car.discount.toLocaleString()}
                    </div>
                    <div className="text-gray-600">ต่อวัน</div>
                  </div>
                ) : (
                  <div>
                    <div className="text-3xl font-bold text-orange-600 mb-1">
                      ฿{car.price.toLocaleString()}
                    </div>
                    <div className="text-gray-600">ต่อวัน</div>
                  </div>
                )}
              </div>

              {/* Date Selection */}
              <form className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    สาขาที่รับรถ
                  </label>
                  <div className="relative">
                    <select
                      value={selectedBranch}
                      onChange={(e) => setSelectedBranch(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 appearance-none"
                      required
                    >
                      <option value="">เลือกสาขา</option>
                      {branches.map((branch) => (
                        <option key={branch.id} value={branch.id}>
                          {branch.name} - {branch.address}
                        </option>
                      ))}
                    </select>
                    <FaMapMarkerAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-orange-500" />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    วันที่และเวลารับรถ
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
                        required
                      />
                      <FaCalendarAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-orange-500" />
                    </div>
                    <div className="relative">
                      <input
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
                        required
                      />
                      <FaClock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-orange-500" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    วันที่และเวลาคืนรถ
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                      <input
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        min={
                          pickupDate || new Date().toISOString().split("T")[0]
                        }
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
                        required
                      />
                      <FaCalendarAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-orange-500" />
                    </div>
                    <div className="relative">
                      <input
                        type="time"
                        value={returnTime}
                        onChange={(e) => setReturnTime(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
                        required
                      />
                      <FaClock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-orange-500" />
                    </div>
                  </div>
                </div>

                {/* Price Breakdown */}
                {pickupDate &&
                  returnDate &&
                  pickupTime &&
                  returnTime &&
                  selectedBranch && (
                    <motion.div
                      className="bg-gray-50 p-6 rounded-xl border border-gray-200"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="font-semibold mb-4 text-gray-900">
                        สรุปค่าใช้จ่าย
                      </h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">
                            ค่าเช่ารถ {totalDays} วัน
                          </span>
                          <span className="font-medium">
                            ฿
                            {(
                              (car.discount || car.price) * totalDays
                            ).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">
                            ประกันภัยพื้นฐาน
                          </span>
                          <span className="text-green-600 font-medium">
                            ฟรี
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">ส่งรถถึงที่</span>
                          <span className="text-green-600 font-medium">
                            ฟรี
                          </span>
                        </div>
                        <div className="border-t border-gray-300 pt-3">
                          <div className="flex justify-between items-center">
                            <span className="text-lg font-bold text-gray-900">
                              ราคารวมทั้งสิ้น
                            </span>
                            <span className="text-2xl font-bold text-orange-600">
                              ฿
                              {(
                                (car.discount || car.price) * totalDays
                              ).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                <motion.button
                  type="button"
                  onClick={handleBooking}
                  className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={
                    !pickupDate ||
                    !returnDate ||
                    !pickupTime ||
                    !returnTime ||
                    !selectedBranch
                  }
                >
                  จองเลย
                </motion.button>

                <div className="text-center">
                  <p className="text-sm text-gray-500">
                    ยังไม่มีการตัดเงินในขั้นตอนนี้
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    การจองสามารถยกเลิกได้ฟรีภายใน 24 ชั่วโมง
                  </p>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {showImageModal && (
        <motion.div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowImageModal(false)}
        >
          <motion.div
            className="relative max-w-7xl w-full max-h-[90vh]"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={car.images[selectedImageIndex]}
              alt={car.name}
              className="w-full h-full object-contain rounded-2xl"
            />
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute top-6 right-6 bg-white/10 text-white p-3 rounded-full hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm"
            >
              <FaTimes className="text-2xl" />
            </button>
            <button
              onClick={prevImage}
              className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/10 text-white p-4 rounded-full hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm"
            >
              <FaChevronLeft className="text-2xl" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white/10 text-white p-4 rounded-full hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm"
            >
              <FaChevronRight className="text-2xl" />
            </button>
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-6 py-3 rounded-full text-sm font-medium backdrop-blur-sm">
              {selectedImageIndex + 1} / {car.images.length}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default CarDetail;
