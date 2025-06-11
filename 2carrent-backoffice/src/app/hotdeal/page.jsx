"use client";
import { useState, useEffect } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Navigation } from "@/components/Navbar";
import { serviceGetCarAll } from "@/services/car";
import { serviceGetCarModelAll } from "@/services/carmodel";
import { Select, Card, message, Input, Badge, Tooltip, Spin } from "antd";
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
  const [selectedCars, setSelectedCars] = useState([]); // รถที่เลือกสำหรับ hot deal
  const [carList, setCarList] = useState([]); // รายการรถทั้งหมด
  const [carModelList, setCarModelList] = useState([]); // รายการรุ่นรถทั้งหมด
  const [selectedCarModel, setSelectedCarModel] = useState(null); // รุ่นรถที่เลือกสำหรับกรอง
  const [searchText, setSearchText] = useState(""); // สำหรับค้นหารถ
  const [startDate, setStartDate] = useState(null); // เก็บวันที่เริ่มต้น
  const [endDate, setEndDate] = useState(null); // เก็บวันที่สิ้นสุด
  const [loadingHotDeals, setLoadingHotDeals] = useState(false);
  const [hotDeals, setHotDeals] = useState([]);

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
      // ตัวอย่าง response ปกติจะเป็น res.data.data หรือ res.data แล้วแต่ backend ส่ง
      setHotDeals(res.data?.data || []);
    } catch (err) {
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
    if (selectedCars.length === 0) {
      message.warning("กรุณาเลือกรถสำหรับโปรโมชั่น");
      return;
    }
    try {
      const payload = {
        discount_percentage: discount,
        start_date: startDate.format("YYYY-MM-DD HH:mm:ss"),
        end_date: endDate.format("YYYY-MM-DD HH:mm:ss"),
        is_active: true,
        car_models: selectedCars.map((car) => car.car_model_id),
      };
      await serviceCreateHotDeal(payload);
      message.success("สร้าง Hot Deal สำเร็จ");
      setStartDate(null);
      setEndDate(null);
      setSelectedCars([]);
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
  //   useEffect(() => {
  //     let interval;
  //     if (startDate && endDate) {
  //       interval = setInterval(() => {
  //         const now = dayjs();
  //         if (now.isBefore(startDate) || now.isAfter(endDate)) {
  //           setTimeLeft(0);
  //         } else {
  //           setTimeLeft(endDate.diff(now, "second"));
  //         }
  //       }, 1000);
  //     } else {
  //       setTimeLeft(0);
  //     }
  //     return () => clearInterval(interval);
  //   }, [startDate, endDate]);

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
    cars: false,
    models: false,
  });
  const [error, setError] = useState({
    cars: null,
    models: null,
  });

  // เพิ่ม useEffect สำหรับโหลดข้อมูลรถและรุ่นรถ
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoading((prev) => ({ ...prev, models: true }));
        await onGetCarModel();
        setLoading((prev) => ({ ...prev, cars: true }));
        await onGetCar();
      } catch (error) {
        console.error("Error loading initial data:", error);
      } finally {
        setLoading((prev) => ({ cars: false, models: false }));
      }
    };
    loadInitialData();
  }, []);

  // ฟังก์ชันสำหรับโหลดข้อมูลรุ่นรถ
  const onGetCarModel = async () => {
    try {
      setError((prev) => ({ ...prev, models: null }));
      const res = await serviceGetCarModelAll({
        getAll: true,
        timeout: 10000, // เพิ่ม timeout เป็น 10 วินาที
      });
      const { response, status } = res.data;
      if (status) {
        setCarModelList(response.data);
      }
    } catch (error) {
      console.error("Error loading car models:", error);
      setError((prev) => ({
        ...prev,
        models:
          error.response?.data?.message ||
          "ไม่สามารถโหลดข้อมูลรุ่นรถได้ กรุณาลองใหม่อีกครั้ง",
      }));
      message.error("เกิดข้อผิดพลาดในการโหลดข้อมูลรุ่นรถ");
    }
  };

  // ฟังก์ชันสำหรับโหลดข้อมูลรถ
  const onGetCar = async () => {
    try {
      setError((prev) => ({ ...prev, cars: null }));
      const res = await serviceGetCarAll({
        getAll: true,
        car_model_id: selectedCarModel?.car_model_id,
        is_active: 1,
        timeout: 10000, // เพิ่ม timeout เป็น 10 วินาที
      });
      const { response, status } = res.data;
      if (status) {
        setCarList(response.data);
      }
    } catch (error) {
      console.error("Error loading cars:", error);
      setError((prev) => ({
        ...prev,
        cars:
          error.response?.data?.message ||
          "ไม่สามารถโหลดข้อมูลรถได้ กรุณาลองใหม่อีกครั้ง",
      }));
      message.error("เกิดข้อผิดพลาดในการโหลดข้อมูลรถ");
    }
  };

  // อัพเดทรายการรถเมื่อมีการเลือกรุ่นรถ
  useEffect(() => {
    const loadCars = async () => {
      try {
        setLoading((prev) => ({ ...prev, cars: true }));
        await onGetCar();
      } catch (error) {
        console.error("Error loading cars:", error);
      } finally {
        setLoading((prev) => ({ ...prev, cars: false }));
      }
    };
    loadCars();
  }, [selectedCarModel]);

  // ฟังก์ชันสำหรับเลือก/ยกเลิกการเลือกรถ
  const handleCarSelect = (car) => {
    setSelectedCars((prev) => {
      const isSelected = prev.some((c) => c.car_id === car.car_id);
      if (isSelected) {
        return prev.filter((c) => c.car_id !== car.car_id);
      } else {
        return [...prev, car];
      }
    });
  };

  // ฟังก์ชันสำหรับค้นหารถ
  const filteredCars = carList.filter((car) => {
    const searchLower = searchText.toLowerCase();
    return (
      car.car_model_name.toLowerCase().includes(searchLower) ||
      car.license_plate.toLowerCase().includes(searchLower)
    );
  });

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
                    <div className="mt-8">
                      <h2 className="text-xl font-bold mb-3">
                        🔥 Hot Deals ที่มีอยู่
                      </h2>
                      {loadingHotDeals ? (
                        <Spin />
                      ) : (
                        <ul>
                          {hotDeals.length > 0 ? (
                            hotDeals.map((deal) => {
                              const timeLeft = getTimeLeftForDeal(
                                deal.start_date,
                                deal.end_date
                              );
                            

                              return (
                                <li
                                  key={deal.hot_deal_id}
                                  className="mb-2 p-3 bg-orange-50 rounded-xl border border-orange-200"
                                >
                                  <div className="font-semibold text-orange-700">
                                    {deal.discount_percentage}% |{" "}
                                    {dayjs(deal.start_date).format(
                                      "YYYY-MM-DD HH:mm"
                                    )}{" "}
                                    -{" "}
                                    {dayjs(deal.end_date).format(
                                      "YYYY-MM-DD HH:mm"
                                    )}
                                  </div>
                                  <div className="flex justify-center gap-2 my-1">
                                    
                                    
                                  </div>
                                  <div className="text-gray-700 text-sm">
                                    รถทั้งหมด:{" "}
                                    {deal.car_models
                                      ?.map((car) => car.car_model_name)
                                      .join(", ")}
                                  </div>
                                  <button
                                    onClick={() =>
                                      handleDeleteHotDeal(deal.hot_deal_id)
                                    }
                                    className="top-3 right-3 text-red-500 hover:text-white hover:bg-red-500 rounded-full p-2 transition"
                                    title="ลบดีลนี้"
                                  >
                                    ลบดีลนี้
                                  </button>
                                </li>
                              );
                            })
                          ) : (
                            <div className="text-gray-400">
                              ยังไม่มี Hot Deal ในระบบ
                            </div>
                          )}
                        </ul>
                      )}
                    </div>
                    <div className="md:col-span-2 bg-white p-4 rounded-lg shadow-sm">
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-medium text-gray-700">
                            เลือกรถที่เข้าร่วมโปรโมชั่น
                          </h3>
                          <Badge
                            count={selectedCars.length}
                            style={{ backgroundColor: "#f97316" }}
                            showZero
                          />
                        </div>

                        {/* Search and Filter Section */}
                        <div className="flex flex-col sm:flex-row gap-3">
                          <div className="flex-1 relative group">
                            <Input
                              placeholder="ค้นหาด้วยรุ่นรถหรือทะเบียน..."
                              prefix={
                                <SearchOutlined
                                  className={`${
                                    loading.cars || loading.models
                                      ? "text-gray-300"
                                      : "text-orange-400 group-hover:text-orange-500"
                                  }`}
                                />
                              }
                              value={searchText}
                              onChange={(e) => setSearchText(e.target.value)}
                              className={`w-full rounded-lg border-2 ${
                                loading.cars || loading.models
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
                              disabled={loading.cars || loading.models}
                              size="large"
                            />
                            {searchText && (
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 bg-white px-2 py-0.5 rounded-full">
                                {filteredCars.length} รายการ
                              </span>
                            )}
                          </div>
                          <div className="relative group">
                            <Select
                              placeholder="กรองตามรุ่นรถ"
                              allowClear
                              style={{
                                width: "100%",
                                minWidth: "200px",
                              }}
                              className={`rounded-lg border-2 ${
                                loading.models
                                  ? "border-gray-200 bg-gray-50"
                                  : "border-orange-200 group-hover:border-orange-300 focus:border-orange-400"
                              } transition-all duration-200 shadow-sm`}
                              onChange={(value) => {
                                const model = carModelList.find(
                                  (m) => m.car_model_id === value
                                );
                                setSelectedCarModel(model || null);
                              }}
                              value={selectedCarModel?.car_model_id}
                              showSearch
                              filterOption={(input, option) =>
                                (option?.children ?? "")
                                  .toLowerCase()
                                  .includes(input.toLowerCase())
                              }
                              optionFilterProp="children"
                              suffixIcon={
                                loading.models ? (
                                  <LoadingOutlined />
                                ) : (
                                  <FilterOutlined className="text-orange-400 group-hover:text-orange-500" />
                                )
                              }
                              loading={loading.models}
                              disabled={loading.models}
                              size="large"
                            >
                              {carModelList.map((model) => (
                                <Select.Option
                                  key={model.car_model_id}
                                  value={model.car_model_id}
                                >
                                  {model.car_model_name}
                                </Select.Option>
                              ))}
                            </Select>
                          </div>
                        </div>

                        {/* Error Messages */}
                        {(error.cars || error.models) && (
                          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                            {error.models && (
                              <p className="text-sm text-red-600 mb-2">
                                {error.models}
                              </p>
                            )}
                            {error.cars && (
                              <p className="text-sm text-red-600">
                                {error.cars}
                              </p>
                            )}
                            <button
                              onClick={() => {
                                if (error.models) onGetCarModel();
                                if (error.cars) onGetCar();
                              }}
                              className="text-xs text-red-600 hover:text-red-700 underline mt-2"
                            >
                              ลองใหม่อีกครั้ง
                            </button>
                          </div>
                        )}

                        {/* Active Filters Display */}
                        {(searchText || selectedCarModel) && (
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
                            {selectedCarModel && (
                              <Badge
                                count={`รุ่น: ${selectedCarModel.car_model_name}`}
                                style={{ backgroundColor: "#e5e7eb" }}
                                className="text-gray-700"
                              />
                            )}
                          </div>
                        )}

                        {/* Car Grid */}
                        <div className="relative min-h-[200px]">
                          {loading.cars ? (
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
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                              {filteredCars.length > 0 ? (
                                filteredCars.map((car) => {
                                  const isSelected = selectedCars.some(
                                    (c) => c.car_id === car.car_id
                                  );
                                  return (
                                    <Tooltip
                                      key={car.car_id}
                                      title={
                                        isSelected
                                          ? "คลิกเพื่อยกเลิกการเลือก"
                                          : "คลิกเพื่อเลือกรถ"
                                      }
                                    >
                                      <Card
                                        hoverable
                                        className={`cursor-pointer transition-all duration-300 relative group ${
                                          isSelected
                                            ? "border-2 border-orange-500 shadow-lg scale-[1.02]"
                                            : "border border-gray-200 hover:border-orange-300 hover:shadow-md"
                                        }`}
                                        onClick={() => handleCarSelect(car)}
                                        cover={
                                          <div className="h-40 bg-gray-100 flex items-center justify-center overflow-hidden relative">
                                            {car.image_path ? (
                                              <img
                                                src={car.image_path}
                                                alt={car.car_model_name}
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
                                                {car.car_model_name}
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
                                              <div className="flex items-center text-gray-600">
                                                <span className="text-sm font-medium w-20">
                                                  ทะเบียน:
                                                </span>
                                                <span className="text-sm">
                                                  {car.license_plate}
                                                </span>
                                              </div>
                                              {car.vin && (
                                                <div className="flex items-center text-gray-600">
                                                  <span className="text-sm font-medium w-20">
                                                    VIN:
                                                  </span>
                                                  <span className="text-sm">
                                                    {car.vin}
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
                                    {searchText || selectedCarModel
                                      ? "ไม่พบรถที่ตรงกับเงื่อนไขการค้นหา"
                                      : "ไม่พบข้อมูลรถ"}
                                  </div>
                                  <div className="text-gray-300 text-sm">
                                    ลองปรับเงื่อนไขการค้นหาหรือตัวกรองดูนะคะ
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Selected Cars Summary */}
                        {selectedCars.length > 0 && (
                          <div className="mt-6 p-6 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl border border-orange-200 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center">
                                  <CheckCircleFilled className="text-xl text-white" />
                                </div>
                                <div>
                                  <p className="text-orange-800 font-semibold">
                                    เลือกรถแล้ว {selectedCars.length} คัน
                                  </p>
                                  <p className="text-orange-600 text-sm">
                                    รถทั้งหมดจะได้รับส่วนลด {discount}%
                                  </p>
                                </div>
                              </div>
                              <button
                                onClick={() => setSelectedCars([])}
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
                              {selectedCars.map((car) => (
                                <div
                                  key={car.car_id}
                                  className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-orange-200 shadow-sm"
                                >
                                  <span className="text-orange-600 font-medium">
                                    {car.car_model_name}
                                  </span>
                                  <span className="text-gray-400">•</span>
                                  <span className="text-gray-600">
                                    {car.license_plate}
                                  </span>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleCarSelect(car);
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
