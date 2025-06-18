"use client";
import { useState, useEffect } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Navigation } from "@/components/Navbar";
import { serviceGetCarAll } from "@/services/car";
import { serviceGetCarModelAll } from "@/services/carmodel";
import { Select, Card, message, Input, Badge, Tooltip, Spin, Pagination } from "antd";
import {
  SearchOutlined,
  CheckCircleFilled,
  FilterOutlined,
  LoadingOutlined,
} from "@ant-design/icons";
import { serviceGetHotDeals, serviceCreateHotDeal, serviceDeleteHotDeal} from "@/services/hotdeal";
import { DatePicker } from "antd";
import dayjs from "dayjs"; // อาจต้องติดตั้งด้วย npm i dayjs
export default function HotDealPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [discount, setDiscount] = useState(0); // % ส่วนลด
  const [selectedCarModels, setSelectedCarModels] = useState([]); // รุ่นรถที่เลือกสำหรับ hot deal
  const [carModelList, setCarModelList] = useState([]); // รายการรุ่นรถทั้งหมด
  const [selectedCategory, setSelectedCategory] = useState(null); // หมวดหมู่ที่เลือกสำหรับกรอง
  const [searchText, setSearchText] = useState(""); // สำหรับค้นหารุ่นรถ
  const [startDate, setStartDate] = useState(null); // เก็บวันที่เริ่มต้น
  const [endDate, setEndDate] = useState(null); // เก็บวันที่สิ้นสุด
  const [loadingHotDeals, setLoadingHotDeals] = useState(false);
  const [hotDeals, setHotDeals] = useState([]);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12); // แสดง 12 รุ่นรถต่อหน้า
  const [totalItems, setTotalItems] = useState(0);

  function getTimeLeftForDeal(startDate, endDate) {
    const now = dayjs();
    startDate = dayjs(startDate);
    endDate = dayjs(endDate);
    // ถ้ายังไม่ถึงเวลา startDate หรือหมดโปรแล้ว ให้คืน 0
    if (now.isBefore(startDate) || now.isAfter(endDate)) return 0;
    return endDate.diff(now, "second");
  }

  function parseTime(seconds) {
    const days = Math.floor(seconds / (24 * 60 * 60));
    const hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((seconds % (60 * 60)) / 60);
    const secs = seconds % 60;
    return { days, hours, minutes, seconds: secs };
  }

  const fetchHotDeals = async () => {
    setLoadingHotDeals(true);
    try {
      const res = await serviceGetHotDeals();
      console.log('Hot deals response:', res); // Debug log
      console.log('Hot deals data:', res.data); // Debug log
      // ตัวอย่าง response ปกติจะเป็น res.data.data หรือ res.data แล้วแต่ backend ส่ง
      const deals = res.data?.data || res.data || [];
      console.log('Processed deals:', deals); // Debug log
      setHotDeals(deals);
    } catch (err) {
      console.error('Error fetching hot deals:', err); // Debug log
      message.error("โหลด Hot Deal ไม่สำเร็จ");
    } finally {
      setLoadingHotDeals(false);
    }
  };

  useEffect(() => {
    fetchHotDeals();
  }, []);
  // แยก state สำหรับแต่ละหน่วยเวลา

  const handleCreateHotDeal = async () => {
    if (!discount || discount < 1 || discount > 100) {
      message.warning("กรุณากรอกเปอร์เซ็นต์ส่วนลด 1-100%");
      return;
    }
    if (!startDate || !endDate) {
      message.warning("กรุณาเลือกวันเริ่มต้นและสิ้นสุดโปรโมชั่น");
      return;
    }
    if (selectedCarModels.length === 0) {
      message.warning("กรุณาเลือกรุ่นรถสำหรับโปรโมชั่น");
      return;
    }
    try {
      const payload = {
        discount_percentage: discount,
        start_date: startDate.format("YYYY-MM-DD HH:mm:ss"),
        end_date: endDate.format("YYYY-MM-DD HH:mm:ss"),
        is_active: true,
        car_models: selectedCarModels.map((carModel) => carModel.car_model_id),
      };
      await serviceCreateHotDeal(payload);
      message.success("สร้าง Hot Deal สำเร็จ");
      setStartDate(null);
      setEndDate(null);
      setSelectedCarModels([]);
      fetchHotDeals();
    } catch (err) {
      message.error("สร้าง Hot Deal ไม่สำเร็จ");
    }
  };

  const handleDeleteHotDeal = async (hotDealId) => {
    try {
      await serviceDeleteHotDeal(hotDealId);
      message.success("ลบ Hot Deal สำเร็จ");
      fetchHotDeals(); // reload list
    } catch (err) {
      message.error("ลบ Hot Deal ไม่สำเร็จ");
    }
  };
  // คำนวณเวลารวมเป็นวินาที
  const [timeLeft, setTimeLeft] = useState(0);

  // สมมติ startDate, endDate เป็น dayjs object
  useEffect(() => {
    if (endDate) {
      const interval = setInterval(() => {
        const now = dayjs();
        const diff = endDate.diff(now, "second"); // ความต่างเป็นวินาที
        setTimeLeft(diff > 0 ? diff : 0);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setTimeLeft(0);
    }
  }, [endDate]);

  // แปลงวินาทีเป็น วัน ชั่วโมง นาที วินาที สำหรับแสดงผล
  const days = Math.floor(timeLeft / (24 * 60 * 60));
  const hours = Math.floor((timeLeft % (24 * 60 * 60)) / (60 * 60));
  const minutes = Math.floor((timeLeft % (60 * 60)) / 60);
  const seconds = timeLeft % 60;

  //ถ้าอยู่ในชวงโปรจะนับถอยหลัง
    useEffect(() => {
      let interval;
      if (startDate && endDate) {
        interval = setInterval(() => {
          const now = dayjs();
          if (now.isBefore(startDate) || now.isAfter(endDate)) {
            setTimeLeft(0);
          } else {
            setTimeLeft(endDate.diff(now, "second"));
          }
        }, 1000);
      } else {
        setTimeLeft(0);
      }
      return () => clearInterval(interval);
    }, [startDate, endDate]);

  useEffect(() => {
    let interval;
    if (startDate && endDate) {
      const now = dayjs();
      if (now.isBefore(startDate)) {
        setTimeLeft(endDate.diff(startDate, "second"));
      } else if (now.isAfter(endDate)) {
        setTimeLeft(0);
      } else {
        setTimeLeft(endDate.diff(now, "second"));
      }
    } else {
      setTimeLeft(0);
    }
    return () => clearInterval(interval);
  }, [startDate, endDate]);

  const [loading, setLoading] = useState({
    carModels: false,
  });
  const [error, setError] = useState({
    carModels: null,
  });

  // เพิ่ม useEffect สำหรับโหลดข้อมูลรุ่นรถ
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoading((prev) => ({ ...prev, carModels: true }));
        await onGetCarModel();
      } catch (error) {
        console.error("Error loading initial data:", error);
      } finally {
        setLoading((prev) => ({ carModels: false }));
      }
    };
    loadInitialData();
  }, []);

  // ฟังก์ชันสำหรับโหลดข้อมูลรุ่นรถ
  const onGetCarModel = async () => {
    try {
      setError((prev) => ({ ...prev, carModels: null }));
      const res = await serviceGetCarModelAll({
        getAll: true,
        timeout: 10000, // เพิ่ม timeout เป็น 10 วินาที
      });
      const { response, status } = res.data;
      if (status) {
        setCarModelList(response.data);
        setTotalItems(response.data.length);
      }
    } catch (error) {
      console.error("Error loading car models:", error);
      setError((prev) => ({
        ...prev,
        carModels:
          error.response?.data?.message ||
          "ไม่สามารถโหลดข้อมูลรุ่นรถได้ กรุณาลองใหม่อีกครั้ง",
      }));
      message.error("เกิดข้อผิดพลาดในการโหลดข้อมูลรุ่นรถ");
    }
  };

  // ฟังก์ชันสำหรับเลือก/ยกเลิกการเลือกรุ่นรถ
  const handleCarModelSelect = (carModel) => {
    setSelectedCarModels((prev) => {
      const isSelected = prev.some((c) => c.car_model_id === carModel.car_model_id);
      if (isSelected) {
        return prev.filter((c) => c.car_model_id !== carModel.car_model_id);
      } else {
        return [...prev, carModel];
      }
    });
  };

  // ฟังก์ชันสำหรับค้นหารุ่นรถ
  const filteredCarModels = carModelList.filter((carModel) => {
    const searchLower = searchText.toLowerCase();
    return (
      carModel.car_model_name.toLowerCase().includes(searchLower) ||
      (carModel.category_name && carModel.category_name.toLowerCase().includes(searchLower))
    );
  });

  // คำนวณข้อมูลสำหรับ pagination
  const paginatedCarModels = filteredCarModels.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Reset to first page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchText]);

  // Handle page change
  const handlePageChange = (page, size) => {
    setCurrentPage(page);
    setPageSize(size);
  };

  return (
    <div>
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="lg:pl-72">
        <Navigation setSidebarOpen={setSidebarOpen} />
        <main className="py-10">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)]  p-8">
              <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg p-8">
                <div className="bg-orange-100 text-orange-600 px-6 py-2 rounded-full mb-6 flex items-center gap-2 w-fit mx-auto">
                  <span role="img" aria-label="fire" className="text-xl">
                    🔥
                  </span>
                  <span className="font-semibold">ดีลพิเศษ จำนวนจำกัด</span>
                </div>

                <h1 className="text-5xl font-bold text-center mb-3 text-gray-900">
                  รถเช่าราคาพิเศษ
                </h1>

                <div className="text-4xl font-bold text-orange-500 mb-3 text-center">
                  ลด <span className="text-5xl">{discount}%</span>
                </div>

                <div className="text-gray-600 mb-8 text-center text-lg">
                  จองด่วนก่อนหมดเวลา รถคุณภาพดีราคาพิเศษ มีจำนวนจำกัด
                </div>

                <div className="flex justify-center gap-4 mb-10">
                  <TimeBox value={days} label="วัน" />
                  <TimeBox value={hours} label="ชั่วโมง" />
                  <TimeBox value={minutes} label="นาที" />
                  <TimeBox value={seconds} label="วินาที" />
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                    ตั้งค่าโปรโมชั่น
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <label className="flex flex-col items-center text-sm font-medium text-gray-700">
                        เปอร์เซ็นต์ส่วนลด
                        <input
                          type="number"
                          min={1}
                          max={100}
                          value={discount}
                          onChange={(e) => setDiscount(Number(e.target.value))}
                          className="border-2 border-orange-200 rounded-lg px-4 py-2 mt-2 w-32 text-center text-lg font-semibold text-orange-600 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200"
                        />
                        <span className="text-xs text-gray-500 mt-1">
                          1-100%
                        </span>
                      </label>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <h3 className="text-sm font-medium text-gray-700 mb-3 text-center">
                        ระยะเวลาโปรโมชั่น
                      </h3>
                      <div className="flex flex-col gap-3">
                        <label className="flex flex-col text-sm">
                          <span className="text-gray-600">วันเริ่มต้น</span>
                          <DatePicker
                            showTime
                            className="mt-2 w-full"
                            format="YYYY-MM-DD HH:mm"
                            value={startDate}
                            onChange={setStartDate}
                            placeholder="เลือกวันเริ่มต้น"
                          />
                        </label>
                        <label className="flex flex-col text-sm">
                          <span className="text-gray-600">วันสิ้นสุด</span>
                          <DatePicker
                            showTime
                            className="mt-2 w-full"
                            format="YYYY-MM-DD HH:mm"
                            value={endDate}
                            onChange={setEndDate}
                            placeholder="เลือกวันสิ้นสุด"
                            disabledDate={(d) =>
                              startDate && d.isBefore(startDate, "minute")
                            }
                          />
                        </label>
                      </div>
                    </div>
                    <div className="md:col-span-2 mt-8">
                      <div className="flex items-center justify-between mb-3">
                        <h2 className="text-xl font-bold">
                          🔥 Hot Deals ที่มีอยู่ ({hotDeals.length})
                        </h2>
                        <button
                          onClick={fetchHotDeals}
                          disabled={loadingHotDeals}
                          className="px-3 py-1 text-sm bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors disabled:opacity-50"
                        >
                          {loadingHotDeals ? 'กำลังโหลด...' : 'รีเฟรช'}
                        </button>
                      </div>
                      {loadingHotDeals ? (
                        <div className="flex items-center justify-center p-8">
                          <Spin size="large" />
                          <span className="ml-2">กำลังโหลด Hot Deals...</span>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {hotDeals.length > 0 ? (
                            hotDeals.map((deal) => {
                              const timeLeft = getTimeLeftForDeal(
                                deal.start_date,
                                deal.end_date
                              );
                              const isActive = timeLeft > 0;
                              const isExpired = dayjs().isAfter(dayjs(deal.end_date));
                              const isNotStarted = dayjs().isBefore(dayjs(deal.start_date));

                              return (
                                <div
                                  key={deal.hot_deal_id}
                                  className={`p-4 rounded-xl border-2 ${
                                    isActive 
                                      ? 'bg-green-50 border-green-200' 
                                      : isExpired 
                                        ? 'bg-red-50 border-red-200'
                                        : 'bg-yellow-50 border-yellow-200'
                                  }`}
                                >
                                  <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                      <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                        isActive 
                                          ? 'bg-green-100 text-green-700' 
                                          : isExpired 
                                            ? 'bg-red-100 text-red-700'
                                            : 'bg-yellow-100 text-yellow-700'
                                      }`}>
                                        {isActive ? 'กำลังดำเนินการ' : isExpired ? 'หมดเวลาแล้ว' : 'ยังไม่เริ่ม'}
                                      </div>
                                      <div className="text-2xl font-bold text-orange-600">
                                        {deal.discount_percentage}%
                                      </div>
                                    </div>
                                    <button
                                      onClick={() => handleDeleteHotDeal(deal.hot_deal_id)}
                                      className="text-red-500 hover:text-white hover:bg-red-500 rounded-full p-2 transition-colors"
                                      title="ลบดีลนี้"
                                    >
                                      ลบ
                                    </button>
                                  </div>
                                  
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                                    <div>
                                      <div className="text-sm text-gray-600">วันเริ่มต้น:</div>
                                      <div className="font-medium">
                                        {dayjs(deal.start_date).format("DD/MM/YYYY HH:mm")}
                                      </div>
                                    </div>
                                    <div>
                                      <div className="text-sm text-gray-600">วันสิ้นสุด:</div>
                                      <div className="font-medium">
                                        {dayjs(deal.end_date).format("DD/MM/YYYY HH:mm")}
                                      </div>
                                    </div>
                                  </div>

                                  {isActive && timeLeft > 0 && (
                                    <div className="mb-3">
                                      <div className="text-sm text-gray-600 mb-2">เวลาที่เหลือ:</div>
                                      <div className="flex gap-2">
                                        <TimeBox value={Math.floor(timeLeft / (24 * 60 * 60))} label="วัน" />
                                        <TimeBox value={Math.floor((timeLeft % (24 * 60 * 60)) / (60 * 60))} label="ชั่วโมง" />
                                        <TimeBox value={Math.floor((timeLeft % (60 * 60)) / 60)} label="นาที" />
                                        <TimeBox value={timeLeft % 60} label="วินาที" />
                                      </div>
                                    </div>
                                  )}

                                  <div className="mb-3">
                                    <div className="text-sm text-gray-600 mb-1">รุ่นรถที่เข้าร่วม:</div>
                                    <div className="text-sm font-medium">
                                      {deal.car_models && deal.car_models.length > 0 ? (
                                        <div className="flex flex-wrap gap-2">
                                          {deal.car_models.map((car, index) => (
                                            <span 
                                              key={car.car_model_id}
                                              className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs"
                                            >
                                              {car.car_model_name}
                                            </span>
                                          ))}
                                        </div>
                                      ) : (
                                        <span className="text-gray-500">ไม่มีรุ่นรถที่เลือก</span>
                                      )}
                                    </div>
                                  </div>

                                  <div className="text-xs text-gray-500">
                                    ID: {deal.hot_deal_id} | สถานะ: {deal.is_active ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}
                                  </div>
                                </div>
                              );
                            })
                          ) : (
                            <div className="text-center py-8 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
                              <div className="text-gray-400 text-lg mb-2">
                                ยังไม่มี Hot Deal ในระบบ
                              </div>
                              <div className="text-gray-300 text-sm">
                                สร้าง Hot Deal ใหม่เพื่อเริ่มโปรโมชั่น
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    
                    {/* Debug Information */}
                    <div className="md:col-span-2 mt-4 p-4 bg-gray-100 rounded-lg">
                      <details className="text-sm">
                        <summary className="cursor-pointer font-medium text-gray-700 mb-2">
                          Debug Information (คลิกเพื่อดู)
                        </summary>
                        <div className="bg-white p-3 rounded border text-xs">
                          <div className="mb-2">
                            <strong>จำนวน Hot Deals:</strong> {hotDeals.length}
                          </div>
                          <div className="mb-2">
                            <strong>Loading State:</strong> {loadingHotDeals ? 'true' : 'false'}
                          </div>
                          <div className="mb-2">
                            <strong>Raw Data:</strong>
                            <pre className="mt-1 bg-gray-50 p-2 rounded overflow-auto max-h-40">
                              {JSON.stringify(hotDeals, null, 2)}
                            </pre>
                          </div>
                        </div>
                      </details>
                    </div>

                    {/* Car Model Selection Section */}
                    <div className="md:col-span-2 bg-white p-4 rounded-lg shadow-sm">
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-medium text-gray-700">
                            เลือกรุ่นรถที่เข้าร่วมโปรโมชั่น
                          </h3>
                          <Badge
                            count={selectedCarModels.length}
                            style={{ backgroundColor: "#f97316" }}
                            showZero
                          />
                        </div>

                        {/* Search and Filter Section */}
                        <div className="flex flex-col sm:flex-row gap-3">
                          <div className="flex-1 relative group">
                            <Input
                              placeholder="ค้นหาด้วยรุ่นรถหรือหมวดหมู่..."
                              prefix={
                                <SearchOutlined
                                  className={`${
                                    loading.carModels
                                      ? "text-gray-300"
                                      : "text-orange-400 group-hover:text-orange-500"
                                  }`}
                                />
                              }
                              value={searchText}
                              onChange={(e) => setSearchText(e.target.value)}
                              className={`w-full rounded-lg border-2 ${
                                loading.carModels
                                  ? "border-gray-200 bg-gray-50"
                                  : "border-orange-200 group-hover:border-orange-300 focus:border-orange-400"
                              } transition-all duration-200 shadow-sm`}
                              allowClear={{
                                clearIcon: (
                                  <span className="text-gray-400 hover:text-orange-500 transition-colors">
                                    ✕
                                  </span>
                                ),
                              }}
                              disabled={loading.carModels}
                              size="large"
                            />
                            {searchText && (
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 bg-white px-2 py-0.5 rounded-full">
                                {filteredCarModels.length} รายการ
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Error Messages */}
                        {error.carModels && (
                          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-sm text-red-600 mb-2">
                              {error.carModels}
                            </p>
                            <button
                              onClick={() => onGetCarModel()}
                              className="text-xs text-red-600 hover:text-red-700 underline mt-2"
                            >
                              ลองใหม่อีกครั้ง
                            </button>
                          </div>
                        )}

                        {/* Active Filters Display */}
                        {searchText && (
                          <div className="flex flex-wrap gap-2 items-center text-sm">
                            <span className="text-gray-500">
                              ตัวกรองที่ใช้งาน:
                            </span>
                            {searchText && (
                              <Badge
                                count={`ค้นหา: ${searchText}`}
                                style={{ backgroundColor: "#e5e7eb" }}
                                className="text-gray-700"
                              />
                            )}
                          </div>
                        )}

                        {/* Car Model Grid */}
                        <div className="relative min-h-[200px]">
                          {loading.carModels ? (
                            <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75">
                              <Spin
                                indicator={
                                  <LoadingOutlined
                                    style={{ fontSize: 24 }}
                                    spin
                                  />
                                }
                              />
                            </div>
                          ) : (
                            <>
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {paginatedCarModels.length > 0 ? (
                                  paginatedCarModels.map((carModel) => {
                                    const isSelected = selectedCarModels.some(
                                      (c) => c.car_model_id === carModel.car_model_id
                                    );
                                    return (
                                      <Tooltip
                                        key={carModel.car_model_id}
                                        title={
                                          isSelected
                                            ? "คลิกเพื่อยกเลิกการเลือก"
                                            : "คลิกเพื่อเลือกรุ่นรถ"
                                        }
                                      >
                                        <Card
                                          hoverable
                                          className={`cursor-pointer transition-all duration-300 relative group ${
                                            isSelected
                                              ? "border-2 border-orange-500 shadow-lg scale-[1.02]"
                                              : "border border-gray-200 hover:border-orange-300 hover:shadow-md"
                                          }`}
                                          onClick={() => handleCarModelSelect(carModel)}
                                          cover={
                                            <div className="h-40 bg-gray-100 flex items-center justify-center overflow-hidden relative">
                                              {carModel.cover_image ? (
                                                <img
                                                  src={carModel.cover_image}
                                                  alt={carModel.car_model_name}
                                                  className={`w-full h-full object-cover transition-transform duration-300 ${
                                                    isSelected
                                                      ? "scale-105"
                                                      : "group-hover:scale-105"
                                                  }`}
                                                />
                                              ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                                                  <span className="text-gray-400">
                                                    ไม่มีรูปภาพ
                                                  </span>
                                                </div>
                                              )}
                                              {isSelected && (
                                                <div className="absolute inset-0 bg-orange-500/30 bg-opacity-10 transition-opacity duration-300" />
                                              )}
                                              <div
                                                className={`absolute top-3 right-3 transition-all duration-300 ${
                                                  isSelected
                                                    ? "opacity-100 scale-100"
                                                    : "opacity-0 scale-90 group-hover:opacity-100"
                                                }`}
                                              >
                                                <div
                                                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                                    isSelected
                                                      ? "bg-orange-500 text-white"
                                                      : "bg-white text-gray-400 group-hover:text-orange-500"
                                                  }`}
                                                >
                                                  <CheckCircleFilled className="text-xl" />
                                                </div>
                                              </div>
                                            </div>
                                          }
                                        >
                                          <Card.Meta
                                            title={
                                              <div className="flex items-center justify-between">
                                                <span
                                                  className={`font-medium text-lg ${
                                                    isSelected
                                                      ? "text-orange-600"
                                                      : "text-gray-800"
                                                  }`}
                                                >
                                                  {carModel.car_model_name}
                                                </span>
                                                {isSelected && (
                                                  <span className="text-xs px-2 py-1 bg-orange-100 text-orange-600 rounded-full font-medium">
                                                    เลือกแล้ว
                                                  </span>
                                                )}
                                              </div>
                                            }
                                            description={
                                              <div className="mt-2 space-y-1">
                                                {carModel.category_name && (
                                                  <div className="flex items-center text-gray-600">
                                                    <span className="text-sm font-medium w-20">
                                                      หมวดหมู่:
                                                    </span>
                                                    <span className="text-sm">
                                                      {carModel.category_name}
                                                    </span>
                                                  </div>
                                                )}
                                                {carModel.price_per_day && (
                                                  <div className="flex items-center text-gray-600">
                                                    <span className="text-sm font-medium w-20">
                                                      ราคา:
                                                    </span>
                                                    <span className="text-sm">
                                                      ฿{carModel.price_per_day}/วัน
                                                    </span>
                                                  </div>
                                                )}
                                              </div>
                                            }
                                          />
                                        </Card>
                                      </Tooltip>
                                    );
                                  })
                                ) : (
                                  <div className="col-span-full text-center py-12">
                                    <div className="text-gray-400 text-lg mb-2">
                                      {searchText
                                        ? "ไม่พบรุ่นรถที่ตรงกับเงื่อนไขการค้นหา"
                                        : "ไม่พบข้อมูลรุ่นรถ"}
                                    </div>
                                    <div className="text-gray-300 text-sm">
                                      ลองปรับเงื่อนไขการค้นหาหรือตัวกรองดูนะคะ
                                    </div>
                                  </div>
                                )}
                              </div>

                              {/* Pagination */}
                              {filteredCarModels.length > pageSize && (
                                <div className="mt-8 flex justify-center">
                                  <Pagination
                                    current={currentPage}
                                    total={filteredCarModels.length}
                                    pageSize={pageSize}
                                    showSizeChanger
                                    showQuickJumper
                                    showTotal={(total, range) =>
                                      `${range[0]}-${range[1]} จาก ${total} รุ่นรถ`
                                    }
                                    onChange={handlePageChange}
                                    onShowSizeChange={handlePageChange}
                                    pageSizeOptions={['8', '12', '16', '24']}
                                    className="text-center"
                                  />
                                </div>
                              )}
                            </>
                          )}
                        </div>

                        {/* Selected Car Models Summary */}
                        {selectedCarModels.length > 0 && (
                          <div className="mt-6 p-6 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl border border-orange-200 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center">
                                  <CheckCircleFilled className="text-xl text-white" />
                                </div>
                                <div>
                                  <p className="text-orange-800 font-semibold">
                                    เลือกรุ่นรถแล้ว {selectedCarModels.length} รุ่น
                                  </p>
                                  <p className="text-orange-600 text-sm">
                                    รุ่นรถทั้งหมดจะได้รับส่วนลด {discount}%
                                  </p>
                                </div>
                              </div>
                              <button
                                onClick={() => setSelectedCarModels([])}
                                className="px-4 py-2 text-sm text-orange-600 hover:text-orange-700 hover:bg-orange-50 rounded-lg transition-colors duration-200"
                              >
                                ยกเลิกทั้งหมด
                              </button>
                            </div>
                            <button
                              onClick={handleCreateHotDeal}
                              className={`mt-8 w-full bg-orange-500 hover:bg-orange-600 text-white text-lg font-bold py-3 rounded-xl shadow-md transition
                                ${
                                  discount > 0 && startDate && endDate
                                    ? ""
                                    : "opacity-50 cursor-not-allowed"
                                }`}
                              disabled={!(discount > 0 && startDate && endDate)}
                            >
                              สร้าง Hot Deal นี้เลย!
                            </button>
                            <div className="mt-4 flex flex-wrap gap-3">
                              {selectedCarModels.map((carModel) => (
                                <div
                                  key={carModel.car_model_id}
                                  className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-orange-200 shadow-sm"
                                >
                                  <span className="text-orange-600 font-medium">
                                    {carModel.car_model_name}
                                  </span>
                                  {carModel.category_name && (
                                    <>
                                      <span className="text-gray-400">•</span>
                                      <span className="text-gray-600">
                                        {carModel.category_name}
                                      </span>
                                    </>
                                  )}
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleCarModelSelect(carModel);
                                    }}
                                    className="ml-2 text-gray-400 hover:text-orange-500 transition-colors"
                                  >
                                    ✕
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function TimeBox({ value, label }) {
  return (
    <div className="flex flex-col items-center bg-gradient-to-b from-orange-500 to-orange-600 rounded-xl shadow-lg px-6 py-4 min-w-[100px]">
      <div className="text-5xl font-bold text-white">
        {String(value).padStart(2, "0")}
      </div>
      <div className="text-orange-100 text-sm mt-1 font-medium">{label}</div>
    </div>
  );
}
