import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  getCarModelById,
  getConditionsIncluded,
  getConditionsNotIncluded,
  getImage,
} from "../services/api";
import { getCarSpecifications } from "../data/CarDetail";
import { useAuth } from "../context/AuthContext";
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
  FaPhoneAlt,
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
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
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
  const [rawCarData, setRawCarData] = useState(null); // State to hold raw car data


  const BASE_IMG_URL = "http://localhost:7200/public";
  // Add branches data
  const branches = [
    {
      id: "กรุงเทพ-ดอนเมือง",
      name: t("contact.branches.bangkokDonMueang"),
      address: t("carDetails.branches.donmueangAddress")
    },
    {
      id: "กรุงเทพ-สวรรณภูมิ",
      name: t("contact.branches.bangkokSuvarnabhumi"), 
      address: t("carDetails.branches.suvarnabhumiAddress")
    },
    {
      id: "สาขาหาดใหญ่",
      name: t("contact.branches.hatYai"),
      address: t("carDetails.branches.hatyaiAddress")
    }
  ];

  useEffect(() => {
    const fetchCarDetails = async () => {
      try {
        setLoading(true);
        setError(null);

        console.log('🔍 Fetching car details for ID:', id);
        console.log('🔍 API URL:', 'http://localhost:7200/api/v1/guest/cars/' + id);

        // Original API call for all IDs
        const response = await getCarModelById(id);
        console.log('🔍 API Response:', response);

        if (!response || !response.data) {
          throw new Error('No response data received');
        }

        setRawCarData(response.data.data); // เก็บ response ดิบ

        if (response.data.status) {
          const carData = response.data.data;
          console.log('🔍 Car data received:', carData);

          if (!carData) {
            throw new Error('No car data found');
          }

          // ดึงข้อมูล specifications ของรถ
          const specs = getCarSpecifications(carData.car_model_id);

          // แปลง image_path เป็น array ของ url เต็ม
          let galleryImages = [];
          if (carData.image_path) {
            // Check if image_path is already an array (new format) or string (old format)
            if (Array.isArray(carData.image_path)) {
              // New format: image_path is already an array of full URLs
              galleryImages = carData.image_path.filter(img => img && img.trim());
            } else if (typeof carData.image_path === 'string') {
              // Old format: image_path is a comma-separated string
              galleryImages = carData.image_path
                .split(',')
                .map((img) => img.trim())
                .filter((img) => img)
                .map((img) => `${BASE_IMG_URL}${img}`);
            }
          }

          // แปลงข้อมูลจาก API เป็นรูปแบบที่ใช้แสดงผล
          const formattedCar = {
            id: carData.car_model_id,
            name: carData.car_model_name,
            type: "รถยนต์",
            price: parseFloat(carData.price_per_day),
            description: carData.car_model_name,
            images: galleryImages.length > 0 ? galleryImages : (carData.cover_image ? [getImage(carData.cover_image)] : []),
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
          setError(t("carDetails.error.carNotFound"));
        }
      } catch (err) {
        console.error("❌ Error fetching car details:", err);
        console.error("❌ Error details:", {
          message: err.message,
          response: err.response?.data,
          status: err.response?.status,
          url: err.config?.url
        });

        if (err.code === 'ERR_NETWORK') {
          setError('ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต');
        } else if (err.response?.status === 404) {
          setError('ไม่พบข้อมูลรถที่ต้องการ');
        } else if (err.response?.status === 500) {
          setError('เกิดข้อผิดพลาดในเซิร์ฟเวอร์ กรุณาลองใหม่อีกครั้ง');
        } else {
        setError(
            err.response?.data?.message || err.message || t("carDetails.error.fetchError")
        );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCarDetails();
  }, [id, t]);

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
    // ตรวจสอบสถานะการล็อกอิน
    if (!user) {
      alert(t("carDetails.booking.validation.loginRequired"));
      navigate("/login");
      return;
    }

    if (
      !pickupDate ||
      !returnDate ||
      !pickupTime ||
      !returnTime ||
      !selectedBranch
    ) {
      alert(t("carDetails.booking.validation.completeInfo"));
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
      alert(t("common.linkCopied"));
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

  // console.log("rawCarData : ", rawCarData.cover_image);
  // console.log("car : ", car);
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
            {t("carDetails.error.title")}
          </h1>
          <p className="mb-8 text-gray-600 leading-relaxed">{error}</p>
          <motion.button
            onClick={() => navigate("/cars")}
            className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {t("carDetails.error.backToList")}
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
        {/* Header */}
        <motion.div
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.button
            onClick={() => navigate("/cars")}
            className="flex items-center text-gray-600 hover:text-orange-600 transition-colors duration-200"
            whileHover={{ x: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaArrowLeft className="mr-2" />
            {t("carDetails.hero.backToCars")}
          </motion.button>

          <div className="flex items-center gap-3">
            <motion.button
              onClick={toggleFavorite}
              className={`p-3 rounded-full transition-all duration-300 ${isFavorite
                ? "bg-red-500 text-white shadow-lg"
                : "bg-white text-gray-600 hover:text-red-500 shadow-md hover:shadow-lg"
                }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title={t("carDetails.hero.favorite")}
            >
              <FaHeart className="text-xl" />
            </motion.button>
            <motion.button
              onClick={shareItem}
              className="p-3 bg-white text-gray-600 hover:text-orange-600 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title={t("carDetails.hero.share")}
            >
              <FaShare className="text-xl" />
            </motion.button>
          </div>
        </motion.div>

        {/* Title and Price */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="mb-6 lg:mb-0">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                {car.name}
              </h1>
              <p className="text-xl text-gray-600 mb-4">{car.description}</p>
              <div className="flex items-center gap-6 text-gray-600">
                <div className="flex items-center">
                  <FaMapMarkerAlt className="mr-2 text-orange-500" />
                  <span>{car.location}</span>
                </div>
                <div className="flex items-center">
                  <FaStar className="mr-2 text-yellow-400" />
                  <span>{car.rating} ({car.reviewCount} reviews)</span>
                </div>
              </div>
            </div>

            <div className="text-right">
              {car.discount ? (
                <div>
                  <div className="flex items-center justify-end mb-2">
                    <span className="text-2xl text-gray-500 line-through mr-3">
                      ฿{car.price.toLocaleString()}
                    </span>
                    <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full font-semibold">
                      {t("carDetails.hero.discount")} ฿{(car.price - car.discount).toLocaleString()}
                    </span>
                  </div>
                  <div className="text-4xl font-bold text-orange-600 mb-1">
                    ฿{car.discount.toLocaleString()}
                  </div>
                  <div className="text-gray-500">{t("carDetails.hero.perDay")}</div>
                </div>
              ) : (
                <div>
                  <div className="text-4xl font-bold text-orange-600 mb-1">
                    ฿{car.price.toLocaleString()}
                  </div>
                  <div className="text-gray-500">{t("carDetails.hero.perDay")}</div>
                </div>
              )}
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
                  src={
                    car.images && car.images.length > 0
                      ? car.images[selectedImageIndex]
                      : rawCarData && rawCarData.cover_image
                        ? getImage(rawCarData.cover_image)
                        : '/public/logo.jpg'
                  }
                  alt={car.name}
                  className="w-full h-full object-cover transition-all duration-700 ease-in-out"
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
                    title={t("carDetails.gallery.fullscreen")}
                  >
                    <FaEye className="text-xl" />
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Thumbnail Gallery */}
            <div
              className="flex flex-row gap-3 max-h-28 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 lg:grid lg:grid-cols-1 lg:w-80 lg:max-h-[600px] lg:overflow-y-auto lg:overflow-x-hidden bg-white rounded-2xl shadow-lg p-2"
            >
              {car.images.map((image, index) => (
                <motion.button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative h-24 lg:h-28 rounded-2xl overflow-hidden group/thumb ${selectedImageIndex === index
                    ? "ring-4 ring-orange-500 ring-offset-2"
                    : "hover:ring-2 hover:ring-orange-300 ring-offset-2"
                    } transition-all duration-300`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ marginLeft: index === 0 ? 0 : undefined, marginRight: 0 }}
                >
                  <img
                    src={image}
                    alt={`${car.name} ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover/thumb:scale-105"
                  />
                  <div
                    className={`absolute inset-0 transition-colors duration-300 ${selectedImageIndex === index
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
                {t("carDetails.specs.title")}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="text-center p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                  <FaGasPump className="text-orange-500 text-2xl mb-3 mx-auto" />
                  <div className="text-sm text-gray-500 mb-1">{t("carDetails.specs.fuel")}</div>
                  <div className="font-semibold text-gray-900">{car.fuel}</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                  <FaUsers className="text-orange-500 text-2xl mb-3 mx-auto" />
                  <div className="text-sm text-gray-500 mb-1">{t("carDetails.specs.seats")}</div>
                  <div className="font-semibold text-gray-900">
                    {car.seats} {t("carDetails.specs.seatsCount")}
                  </div>
                </div>
              </div>

              {/* Detailed Specifications */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-900">
                  {t("carDetails.specs.technicalDetails")}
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
                {t("carDetails.features.title")}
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
                {t("carDetails.rentalPolicy.title")}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
                  <h3 className="font-bold text-green-700 mb-4 flex items-center text-lg">
                    <FaCheck className="mr-2" /> {t("carDetails.rentalPolicy.included")}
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
                    <FaTimes className="mr-2" /> {t("carDetails.rentalPolicy.notIncluded")}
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
                {t("carDetails.seller.title")}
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
                          {t("carDetails.seller.verified")}
                        </div>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-600">
                      <div className="flex items-center">
                        <FaPhoneAlt className="mr-2 text-orange-500" />
                        <span>{car.seller.phone}</span>
                      </div>
                      <div className="flex items-center">
                        <FaEnvelope className="mr-2 text-orange-500" />
                        <span>{car.seller.email}</span>
                      </div>
                      <div className="flex items-center">
                        <FaClock className="mr-2 text-orange-500" />
                        <span>{t("carDetails.seller.responseTime")} {car.seller.responseTime}</span>
                      </div>
                      <div className="flex items-center">
                        <FaCar className="mr-2 text-orange-500" />
                        <span>{car.seller.totalCars} {t("carDetails.seller.totalCars")}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`text-lg ${i < Math.floor(car.seller.rating)
                            ? "text-yellow-400"
                            : "text-gray-300"
                            }`}
                        />
                      ))}
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {car.seller.rating}
                    </div>
                    <div className="text-sm text-gray-600">{t("carDetails.seller.rating")}</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.button
                    className="flex-1 bg-gradient-to-r from-orange-600 to-orange-700 text-white px-6 py-3 rounded-xl font-semibold hover:from-orange-700 hover:to-orange-800 transition-all duration-300 flex items-center justify-center"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <FaPhoneAlt className="mr-2" />
                    {t("carDetails.seller.contactProvider")}
                  </motion.button>
                  <motion.button
                    className="flex-1 border-2 border-orange-600 text-orange-600 px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 hover:text-white transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {t("carDetails.seller.viewOtherCars")}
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
                  {t("carDetails.booking.title")}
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
                        {t("carDetails.booking.priceSummary.save")} ฿{(car.price - car.discount).toLocaleString()}
                      </span>
                    </div>
                    <div className="text-3xl font-bold text-orange-600 mb-1">
                      ฿{car.discount.toLocaleString()}
                    </div>
                    <div className="text-gray-600">{t("carDetails.booking.priceSummary.perDay")}</div>
                  </div>
                ) : (
                  <div>
                    <div className="text-3xl font-bold text-orange-600 mb-1">
                      ฿{car.price.toLocaleString()}
                    </div>
                    <div className="text-gray-600">{t("carDetails.booking.priceSummary.perDay")}</div>
                  </div>
                )}
              </div>

              {/* Date Selection */}
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">{t("carDetails.booking.form.pickupBranch")}</label>
                  <div className="relative group">
                    <select
                      value={selectedBranch}
                      onChange={(e) => setSelectedBranch(e.target.value)}
                      className="w-full pl-14 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:outline-none transition-all duration-200 bg-white/80 backdrop-blur-sm appearance-none cursor-pointer hover:border-orange-400"
                      required
                    >
                      <option value="" className="py-2 text-gray-500">{t("carDetails.booking.form.selectBranch")}</option>
                      <option value="กรุงเทพ-ดอนเมือง" className="py-2 hover:bg-orange-50">{t('contact.branches.bangkokDonMueang')}</option>
                      <option value="กรุงเทพ-สวรรณภูมิ" className="py-2 hover:bg-orange-50">{t('contact.branches.bangkokSuvarnabhumi')}</option>
                      <option value="สาขาหาดใหญ่" className="py-2 hover:bg-orange-50">{t('contact.branches.hatYai')}</option>
                    </select>
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center">
                      <span className="bg-white/80 ring-2 ring-orange-200 group-hover:ring-orange-400 rounded-full p-1 shadow-sm transition-all duration-200">
                        <FaMapMarkerAlt className="text-orange-500 text-lg group-hover:text-orange-600 transition-colors duration-200" />
                      </span>
                  </div>
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </div>
                  </div>
                  
                  {/* Branch Info Cards */}
                  {selectedBranch && (
                    <motion.div
                      className="mt-4 p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl border border-orange-200"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                            <FaMapMarkerAlt className="text-white text-lg" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">
                            {selectedBranch === "กรุงเทพ-ดอนเมือง" && t('contact.branches.bangkokDonMueang')}
                            {selectedBranch === "กรุงเทพ-สวรรณภูมิ" && t('contact.branches.bangkokSuvarnabhumi')}
                            {selectedBranch === "สาขาหาดใหญ่" && t('contact.branches.hatYai')}
                          </h4>
                          <p className="text-sm text-gray-600 mb-2">
                            {selectedBranch === "กรุงเทพ-ดอนเมือง" && t('contact.addresses.bangkokDonMueang')}
                            {selectedBranch === "กรุงเทพ-สวรรณภูมิ" && t('contact.addresses.bangkokSuvarnabhumi')}
                            {selectedBranch === "สาขาหาดใหญ่" && t('contact.addresses.hatYai')}
                          </p>
                          <div className="flex items-center text-xs text-gray-500">
                            <FaClock className="mr-1" />
                            <span>เปิดบริการ 08:00 - 20:00 น.</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t("carDetails.booking.form.pickupDateTime")}
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative group">
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full pl-14 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:outline-none transition-all duration-200 bg-white/80 backdrop-blur-sm text-xs sm:text-sm"
                        required
                      />
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white/80 ring-2 ring-orange-200 group-hover:ring-orange-400 rounded-full p-1 shadow-sm transition-all duration-200 flex items-center">
                        <FaCalendarAlt className="text-orange-500 text-base group-hover:text-orange-600 transition-colors duration-200" />
                      </span>
                    </div>
                    <div className="relative group">
                      <input
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full pl-14 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:outline-none transition-all duration-200 bg-white/80 backdrop-blur-sm text-xs sm:text-sm"
                        required
                      />
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white/80 ring-2 ring-orange-200 group-hover:ring-orange-400 rounded-full p-1 shadow-sm transition-all duration-200 flex items-center">
                        <FaClock className="text-orange-500 text-base group-hover:text-orange-600 transition-colors duration-200" />
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t("carDetails.booking.form.returnDateTime")}
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative group">
                      <input
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        min={
                          pickupDate || new Date().toISOString().split("T")[0]
                        }
                        className="w-full pl-14 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:outline-none transition-all duration-200 bg-white/80 backdrop-blur-sm text-xs sm:text-sm"
                        required
                      />
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white/80 ring-2 ring-orange-200 group-hover:ring-orange-400 rounded-full p-1 shadow-sm transition-all duration-200 flex items-center">
                        <FaCalendarAlt className="text-orange-500 text-base group-hover:text-orange-600 transition-colors duration-200" />
                      </span>
                    </div>
                    <div className="relative group">
                      <input
                        type="time"
                        value={returnTime}
                        onChange={(e) => setReturnTime(e.target.value)}
                        className="w-full pl-14 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:outline-none transition-all duration-200 bg-white/80 backdrop-blur-sm text-xs sm:text-sm"
                        required
                      />
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white/80 ring-2 ring-orange-200 group-hover:ring-orange-400 rounded-full p-1 shadow-sm transition-all duration-200 flex items-center">
                        <FaClock className="text-orange-500 text-base group-hover:text-orange-600 transition-colors duration-200" />
                      </span>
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
                        {t("carDetails.booking.form.priceBreakdown")}
                      </h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">
                            {t("carDetails.booking.form.rentalFee")} {totalDays} {t("carDetails.booking.form.days")}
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
                            {t("carDetails.booking.form.basicInsurance")}
                          </span>
                          <span className="text-green-600 font-medium">
                            {t("carDetails.booking.form.free")}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">{t("carDetails.booking.form.delivery")}</span>
                          <span className="text-green-600 font-medium">
                            {t("carDetails.booking.form.free")}
                          </span>
                        </div>
                        <div className="border-t border-gray-300 pt-3">
                          <div className="flex justify-between items-center">
                            <span className="text-lg font-bold text-gray-900">
                              {t("carDetails.booking.form.totalPrice")}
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
                  {t("carDetails.booking.form.bookNow")}
                </motion.button>

                <div className="text-center">
                  <p className="text-sm text-gray-500">
                    {t("carDetails.booking.form.noCharge")}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {t("carDetails.booking.form.freeCancellation")}
                  </p>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {/* {showImageModal && (
        <motion.div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowImageModal(false)}
        >
          <motion.div
            className="relative max-w-7xl w-full max-h-[90vh] overflow-y-auto"
            style={{ maxHeight: '90vh', overflowY: 'auto' }}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={car.images[selectedImageIndex]}
              alt={car.name}
              className="w-full max-h-[80vh] object-contain rounded-2xl mx-auto"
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
      )} */}
    </div>
  );
};

export default CarDetail;
