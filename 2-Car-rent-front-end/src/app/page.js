"use client";
import CalendarGridTest from "@/components/calendar/CalendarGridTest";
import CustomButton from "@/components/CustomButton";
import HeaderReservations from "@/components/HeaderReservations";
import React, { useEffect, useState } from "react";
import SwitchSunMoonButton from "@/components/SwitchSunMoonButton";
import { addMonths, format, subMonths } from "date-fns";
import {
  convertDateToDateArray,
  convertDateToMonthYear,
} from "@/functions/ConvertDate";
import CustomDropdown from "@/components/CustomDropdown";
import { motion } from "framer-motion";
import CustomRadio from "@/components/CustomRadio";
import CustomInput from "@/components/CustomInput";
import AlertConfirm from "@/components/AlertConfirm";
import { useDispatch } from "react-redux";
import { showAlertRedux } from "@/redux/alert";
import ContractDetailBox from "@/components/ContractDetailBox";
import CarAvailableListItem from "@/components/CarAvailableListItem";
import { useDrop } from "react-dnd";
import CarScheduleListItem from "@/components/CarScheduleListItem";
import { mockCars, mockBookings, mockAvailableCars } from "@/data/mockData";

export default function page() {
  const [AddNewScheduleState, setAddNewScheduleState] = useState(false);
  const [ChangeCarState, setChangeCarState] = useState(false);
  const [PreCarForChange, setPreCarForChange] = useState(null);
  const [selectedDate, setselectedDate] = useState(new Date());
  const [selectedSchedule, setselectedSchedule] = useState(null);
  const [showContract, setshowContract] = useState(false);
  const dispatch = useDispatch();
  
  // Mock data สำหรับรถยนต์
  const [CarArray, setCarArray] = useState(mockCars);

  // Mock data สำหรับข้อมูลในปฏิทิน
  const [CalendarData, setCalendarData] = useState(mockBookings);

  // Mock data สำหรับรายการจอง
  const [ScheduleData, setScheduleData] = useState(mockBookings);

  // Mock data สำหรับรถที่ใช้ได้
  const [AvailableCars, setAvailableCars] = useState(mockAvailableCars);
  const [sortBy, setsortBy] = useState(null);
  const [viewType, setviewType] = useState(null);
  const [DateArray, setDateArray] = useState([]);
  const [selectedContractType, setSelectedContractType] = useState("Thai Contract");
  const [newBookingData, setNewBookingData] = useState({
    customerName: "สมชาย ใจดี",
    email: "somchai@email.com",
    phone: "+66-81-234-5678",
    pickupDate: "01 July 2025",
    returnDate: "05 July 2025",
    pickupTime: "08:00",
    returnTime: "18:00",
    pickupAddress: "กรุงเทพมหานคร",
    returnAddress: "กรุงเทพมหานคร",
    note: ""
  });

  // Responsive: detect mobile screen
  const [isMobile, setIsMobile] = useState(false);
  // Responsive: detect tablet screens
  const [isTablet, setIsTablet] = useState(false);
  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    getDateArray();
  }, []);

  useEffect(() => {
    getDateArray();
  }, [selectedDate]);

  const getDateArray = () => {
    const dateArray = convertDateToDateArray(selectedDate);
    console.log("dateArray", dateArray);
    setDateArray(dateArray);
  };

  const handleConfirm = () => {
    setselectedSchedule(null);
  };

  const handleCreateBooking = () => {
    if (PreCarForChange) {
      const newBooking = {
        id: ScheduleData.length + 1,
        img: "/temp/avatar.png",
        name: newBookingData.customerName,
        color: "#" + Math.floor(Math.random()*16777215).toString(16),
        carIndex: CarArray.findIndex(car => car.name === PreCarForChange.name),
        startDay: 1,
        endDay: 5,
        status: "pending",
        customerInfo: {
          name: newBookingData.customerName,
          email: newBookingData.email,
          phone: newBookingData.phone,
          idCard: "1-2345-67890-12-3"
        },
        bookingInfo: {
          pickupDate: newBookingData.pickupDate,
          returnDate: newBookingData.returnDate,
          pickupTime: newBookingData.pickupTime,
          returnTime: newBookingData.returnTime,
          pickupAddress: newBookingData.pickupAddress,
          returnAddress: newBookingData.returnAddress,
          note: newBookingData.note
        },
        paymentInfo: {
          dailyRate: PreCarForChange.dailyRate || 1200,
          totalDays: 5,
          totalAmount: (PreCarForChange.dailyRate || 1200) * 5,
          deposit: PreCarForChange.deposit || 5000,
          deliveryFee: 0
        }
      };

      setScheduleData([...ScheduleData, newBooking]);
      setCalendarData([...CalendarData, newBooking]);
      
      dispatch(
        showAlertRedux({
          title: "สำเร็จ!",
          detail: "สร้างการจองใหม่เรียบร้อยแล้ว",
          confirmColor: "var(--green)",
          confirmFunction: () => {
            setAddNewScheduleState(false);
            setPreCarForChange(null);
          },
        })
      );
    } else {
      dispatch(
        showAlertRedux({
          title: "แจ้งเตือน",
          detail: "กรุณาเลือกรถที่ต้องการจอง",
          confirmColor: "var(--red)",
          confirmFunction: () => {},
        })
      );
    }
  };

  const handleChangeCar = () => {
    if (PreCarForChange && selectedSchedule) {
      const updatedSchedule = {
        ...selectedSchedule,
        carIndex: CarArray.findIndex(car => car.name === PreCarForChange.name),
        paymentInfo: {
          ...selectedSchedule.paymentInfo,
          dailyRate: PreCarForChange.dailyRate || 1200,
          totalAmount: (PreCarForChange.dailyRate || 1200) * selectedSchedule.paymentInfo.totalDays,
          deposit: PreCarForChange.deposit || 5000
        }
      };

      const updatedScheduleData = ScheduleData.map(schedule => 
        schedule.id === selectedSchedule.id ? updatedSchedule : schedule
      );
      const updatedCalendarData = CalendarData.map(schedule => 
        schedule.id === selectedSchedule.id ? updatedSchedule : schedule
      );

      setScheduleData(updatedScheduleData);
      setCalendarData(updatedCalendarData);
      setSelectedSchedule(updatedSchedule);

      dispatch(
        showAlertRedux({
          title: "สำเร็จ!",
          detail: "เปลี่ยนรถเรียบร้อยแล้ว",
          confirmColor: "var(--green)",
          confirmFunction: () => {
            setChangeCarState(false);
            setPreCarForChange(null);
          },
        })
      );
    } else {
      dispatch(
        showAlertRedux({
          title: "แจ้งเตือน",
          detail: "กรุณาเลือกรถที่ต้องการเปลี่ยน",
          confirmColor: "var(--red)",
          confirmFunction: () => {},
        })
      );
    }
  };

  const ScheduleList = () => {
    return (
      <div className="flex flex-col p-3.5 gap-2.5">
        <div className="flex flex-row justify-between items-center">
          <div className="font-semibold text-sm">Schedule list</div>
          <CustomDropdown
            placeholder="Sort by newest"
            bgColor="white"
            borderColor="var(--primary)"
            textColor="var(--primary)"
            fontWeight="600"
            paddingVertical={6}
            rightIconPath={"/icons/arrow-down.png"}
            data={[
              {
                value: "newest",
                title: "newest",
              },
              {
                value: "oldest",
                title: "oldest",
              },
              {
                value: "date",
                title: "date",
              },
            ]}
            value={sortBy}
            onValueChange={setsortBy}
          />
        </div>
        {ScheduleData.map((item, index) => {
          let nowDate = new Date(selectedDate);
          const startDate = new Date(nowDate.setDate(item.startDay));
          const endDate = new Date(nowDate.setDate(item.endDay));
          return (
            <div
              key={index}
              className="px-[5px] rounded-sm shadow z-50 flex flex-row gap-2.5 items-center overflow-hidden cursor-pointer active:opacity-70 select-none"
              style={{
                backgroundColor: item.color,
                width: "100%",
                height: 55,
              }}
              onClick={() => {
                setselectedSchedule(item);
              }}
            >
              <img src={item.img} className="w-10 rounded-full select-none" />
              <div className="flex-1 flex flex-row gap-1 text-white font-semibold text-base overflow-hidden text-ellipsis">
                <div>{item.name}</div>
                <div>- {CarArray[item.carIndex]?.name}</div>
                <div>
                  ( {format(startDate, "dd/MM/yyyy ")}
                  {startDate != endDate
                    ? " - " + format(endDate, "dd/MM/yyyy ")
                    : " "}
                  )
                </div>
                <div className="ml-auto text-xs">
                  {item.status === "confirmed" ? "✅ ยืนยันแล้ว" : "⏳ รอยืนยัน"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };
  const AddNewSchedule = () => {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col p-3.5 gap-4"
      >
        <div className="font-semibold text-sm">Add new Schedule</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0">
          <div className="flex flex-col gap-2.5 pr-3.5">
            <div className="font-semibold text-xl">Select car</div>
            <div className="grid grid-rows-2 gap-2.5">
              <div
                ref={drop}
                className="flex-1 flex flex-col items-center justify-center gap-2.5 border border-dashed border-primary rounded-sm"
              >
                {PreCarForChange ? (
                  <div className="border-2 border-primary rounded-sm px-2.5 py-[5px] flex flex-col">
                    <img
                      src="/icons/cancel.png"
                      className="w-4 object-contain self-end cursor-pointer"
                      onClick={() => {
                        setPreCarForChange(null);
                      }}
                    />
                    <div className="flex flex-row items-center gap-1.5  ">
                      <img
                        src="/icons/camera.png"
                        className="w-5 object-contain"
                      />
                      <div className="flex-1 font-semibold text-xl">
                        {" "}
                        {PreCarForChange?.name}
                      </div>
                      <div className="border-primary text-xs text-primary border rounded-sm px-1">
                        A
                      </div>
                      <div className="border-primary text-xs text-primary border rounded-sm px-3">
                        2021-2023
                      </div>
                    </div>
                  </div>
                ) : null}
                <div
                  className="flex flex-row gap-2.5 items-center"
                  style={{
                    opacity: isActive ? 0.4 : 1,
                  }}
                >
                  <img
                    src="/icons/drag.png"
                    className="w-[34px] object-contain"
                  />
                  <div className="text-primary font-semibold">
                    Just drag the car you want to change here, or pick one from
                    the list.
                  </div>
                </div>
              </div>
                          <div className="overflow-y-auto h-[150px] border-primary border rounded-sm">
              <div className="bg-primary px-2.5 py-[5px] text-sm font-semibold text-white">
                Available Car List
              </div>
              <div className="flex flex-col items-start">
                {AvailableCars.map((item, index) => {
                  return (
                    <CarAvailableListItem
                      key={index}
                      CarItem={item}
                      isSelect={item == PreCarForChange}
                      onDropItem={(value) => {
                        setPreCarForChange(value);
                      }}
                    />
                  );
                })}
              </div>
            </div>
            </div>
          </div>
          <div className="flex flex-col gap-2.5 pt-6 mt-6 border-t border-border md:pt-0 md:mt-0 md:border-t-0 md:px-3.5 md:border-x md:border-x-border">
            <div className="font-semibold text-xl">Reservation detail</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
              <CustomInput
                title="Pickup date"
                value={newBookingData.pickupDate}
                rightIconPath={"/icons/calendar-outline-black.png"}
                onChange={(e) => setNewBookingData({...newBookingData, pickupDate: e.target.value})}
              />
              <CustomInput
                title="Return date"
                value={newBookingData.returnDate}
                rightIconPath={"/icons/calendar-outline-black.png"}
                onChange={(e) => setNewBookingData({...newBookingData, returnDate: e.target.value})}
              />
              <CustomInput
                title="Pickup time"
                value={newBookingData.pickupTime}
                rightIconPath={"/icons/time-black.png"}
                onChange={(e) => setNewBookingData({...newBookingData, pickupTime: e.target.value})}
              />
              <CustomInput
                title="Return time"
                value={newBookingData.returnTime}
                rightIconPath={"/icons/time-black.png"}
                onChange={(e) => setNewBookingData({...newBookingData, returnTime: e.target.value})}
              />
              <CustomInput 
                title="Pickup address" 
                value={newBookingData.pickupAddress}
                onChange={(e) => setNewBookingData({...newBookingData, pickupAddress: e.target.value})}
              />
              <CustomInput 
                title="Return address" 
                value={newBookingData.returnAddress}
                onChange={(e) => setNewBookingData({...newBookingData, returnAddress: e.target.value})}
              />
              <div className="col-span-2">
                <CustomInput 
                  title="Note" 
                  value={newBookingData.note}
                  onChange={(e) => setNewBookingData({...newBookingData, note: e.target.value})}
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2.5 pt-6 mt-6 border-t border-border md:pt-0 md:mt-0 md:border-t-0 md:pl-3.5">
            <div className="flex flex-col sm:flex-row gap-2.5 items-start sm:items-center">
              <div className="font-semibold text-xl">Customer</div>
              <div className="flex-1 hidden sm:block" />
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-1.5 w-full sm:w-auto">
                <CustomRadio 
                  text={"Thai Contract"} 
                  id={"1"} 
                  checked={selectedContractType === "Thai Contract"}
                  onChange={() => setSelectedContractType("Thai Contract")}
                />
                <CustomRadio 
                  text={"English Contract"} 
                  id={"1"} 
                  checked={selectedContractType === "English Contract"}
                  onChange={() => setSelectedContractType("English Contract")}
                />
              </div>
            </div>
            <CustomInput 
              title="Customer name" 
              value={newBookingData.customerName}
              onChange={(e) => setNewBookingData({...newBookingData, customerName: e.target.value})}
            />
            <CustomInput 
              title="Email" 
              value={newBookingData.email}
              onChange={(e) => setNewBookingData({...newBookingData, email: e.target.value})}
            />
            <CustomInput 
              title="Mobile number" 
              value={newBookingData.phone}
              onChange={(e) => setNewBookingData({...newBookingData, phone: e.target.value})}
            />
          </div>
        </div>
        <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-4 mt-4 px-4 sm:px-0 sm:mx-auto">
          <CustomButton
            fontWeight="600"
            text="Cancel"
            bgColor="white"
            textColor="var(--foreground)"
            borderColor="var(--border)"
            className="w-full sm:w-auto"
            onClick={() => {
              setAddNewScheduleState(false);
              setPreCarForChange(null);
            }}
          />
          <CustomButton
            fontWeight="600"
            text="Create"
            bgColor="var(--blue)"
            borderColor="var(--blue)"
            className="w-full sm:w-auto"
            onClick={handleCreateBooking}
          />
        </div>
      </motion.div>
    );
  };
  const ViewDetailSchedule = () => {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col p-3.5 gap-2.5"
      >
        <div className="font-semibold text-sm">View Details</div>
        <div className="flex flex-col md:grid md:grid-cols-5 gap-4 md:gap-0">
          <div className="md:col-span-2 md:pr-3.5 flex flex-col gap-2.5 items-start">
            <div className="flex flex-row items-center gap-1.5 py-[5px]">
              <img src="/icons/camera.png" className="w-5 object-contain" />
              <div className="flex-1 font-semibold text-xl">
                {selectedSchedule ? CarArray[selectedSchedule.carIndex]?.name : "TOYOTA CAMRY"}
              </div>
              <div className="border-primary text-xs text-primary border rounded-sm px-1">
                {selectedSchedule ? CarArray[selectedSchedule.carIndex]?.owner?.charAt(0) : "A"}
              </div>
              <div className="border-primary text-xs text-primary border rounded-sm px-3">
                {selectedSchedule ? CarArray[selectedSchedule.carIndex]?.years : "2022-2024"}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 w-full">
              <CustomInput
                title="Pickup date"
                value={selectedSchedule ? selectedSchedule.bookingInfo?.pickupDate : "01 July 2025"}
                rightIconPath={"/icons/calendar-outline-black.png"}
              />
              <CustomInput
                title="Return date"
                value={selectedSchedule ? selectedSchedule.bookingInfo?.returnDate : "05 July 2025"}
                rightIconPath={"/icons/calendar-outline-black.png"}
              />
              <CustomInput
                title="Pickup time"
                value={selectedSchedule ? selectedSchedule.bookingInfo?.pickupTime : "08:00"}
                rightIconPath={"/icons/time-black.png"}
              />
              <CustomInput
                title="Return time"
                value={selectedSchedule ? selectedSchedule.bookingInfo?.returnTime : "18:00"}
                rightIconPath={"/icons/time-black.png"}
              />
              <CustomInput 
                title="Pickup address" 
                value={selectedSchedule ? selectedSchedule.bookingInfo?.pickupAddress : "กรุงเทพมหานคร"} 
              />
              <CustomInput 
                title="Return address" 
                value={selectedSchedule ? selectedSchedule.bookingInfo?.returnAddress : "กรุงเทพมหานคร"} 
              />
              <div className="col-span-2">
                <CustomInput 
                  title="Note" 
                  value={selectedSchedule ? selectedSchedule.bookingInfo?.note : ""} 
                />
              </div>
            </div>
          </div>
          <div className="md:col-span-2 md:px-3.5 flex flex-col gap-2.5 md:border-x md:border-x-border">
            <div className="flex flex-row gap-1.5 items-center">
              <div className="font-semibold text-xl">Customer</div>
              <div className="flex-1" />
              <CustomRadio 
                text={"Thai Contract"} 
                id={"4"} 
                checked={selectedContractType === "Thai Contract"}
                onChange={() => setSelectedContractType("Thai Contract")}
              />
              <CustomRadio 
                text={"English Contract"} 
                id={"4"} 
                checked={selectedContractType === "English Contract"}
                onChange={() => setSelectedContractType("English Contract")}
              />
            </div>
            <CustomInput 
              title="Customer name" 
              value={selectedSchedule ? selectedSchedule.customerInfo?.name : "ABC DFG"} 
            />
            <CustomInput 
              title="Email" 
              value={selectedSchedule ? selectedSchedule.customerInfo?.email : "ABC@DFG.com"} 
            />
            <CustomInput 
              title="Mobile number" 
              value={selectedSchedule ? selectedSchedule.customerInfo?.phone : "+6600-000-0000"} 
            />
          </div>
          <div className="md:pl-3.5 flex flex-col gap-2.5">
            <CustomButton
              fontWeight="600"
              leftIconPath={"/icons/confirm-circle.png"}
              text="Confirm reservation"
              bgColor="var(--green)"
              borderColor="var(--green)"
              width="100%"
              onClick={() => {
                dispatch(
                  showAlertRedux({
                    title: "Are you sure?",
                    detail:
                      "Do you really want to cancel these reservation? This process cannot be undone",
                    confirmColor: "var(--blue)",
                    confirmFunction: () => {
                      handleConfirm();
                    },
                  })
                );
              }}
            />
            <CustomButton
              fontWeight="600"
              leftIconPath={"/icons/eye.png"}
              text="View contract data"
              onClick={() => {
                setshowContract(true);
              }}
            />
            <CustomButton
              fontWeight="600"
              leftIconPath={"/icons/swap-white.png"}
              text="Change car"
              bgColor="var(--blue)"
              borderColor="var(--blue)"
              onClick={() => {
                setChangeCarState(true);
                setPreCarForChange(null);
              }}
            />
            <CustomButton
              fontWeight="600"
              leftIconPath={"/icons/cancel.png"}
              text="Request cancel reservation"
              bgColor="white"
              textColor="var(--red)"
              borderColor="var(--red)"
              onClick={() => {
                dispatch(
                  showAlertRedux({
                    title: "Are you sure?",
                    detail:
                      "Do you really want to cancel these reservation? This process cannot be undone",
                    confirmColor: "var(--red)",
                    confirmFunction: () => {
                      handleConfirm();
                    },
                  })
                );
              }}
            />
          </div>
        </div>
        <div className="flex flex-row mx-auto">
          <CustomButton
            fontWeight="600"
            text="Cancel"
            bgColor="white"
            textColor="var(--foreground)"
            borderColor="white"
            onClick={() => {
              setselectedSchedule(null);
            }}
          />
          <CustomButton
            fontWeight="600"
            text="Save"
            bgColor="var(--blue)"
            borderColor="var(--blue)"
            onClick={() => {
              setselectedSchedule(null);
            }}
          />
        </div>
      </motion.div>
    );
  };

  const [{ canDrop, isOver }, drop] = useDrop(() => ({
    accept: "car",
    drop: () => ({ name: "Dustbin" }),
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  }));
  const isActive = canDrop && isOver;

  const ChangeCarDND = () => {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col p-3.5 gap-4"
      >
        <div className="font-semibold text-sm">View Details</div>
        <div className="flex flex-col md:flex-row gap-4 md:gap-2.5">
          <div
            ref={drop}
            className="flex-1 flex flex-col items-center justify-center gap-2.5 border border-dashed border-primary rounded-sm min-h-[150px] md:min-h-[200px]"
          >
            {PreCarForChange ? (
              <div className="border-2 border-primary rounded-sm px-2.5 py-2 flex flex-col w-full max-w-md">
                <img
                  src="/icons/cancel.png"
                  className="w-4 object-contain self-end cursor-pointer"
                  onClick={() => {
                    setPreCarForChange(null);
                  }}
                />
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-1.5">
                  <img src="/icons/camera.png" className="w-5 object-contain" />
                  <div className="flex-1 font-semibold text-xl">
                    {PreCarForChange?.name}
                  </div>
                  <div className="flex flex-row gap-1.5">
                    <div className="border-primary text-xs text-primary border rounded-sm px-1">
                      A
                    </div>
                    <div className="border-primary text-xs text-primary border rounded-sm px-3">
                      2021-2023
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
            <div
              className="flex flex-col sm:flex-row gap-2.5 items-center text-center sm:text-left"
              style={{
                opacity: isActive ? 0.4 : 1,
              }}
            >
              <img src="/icons/drag.png" className="w-[34px] object-contain" />
              <div className="text-primary font-semibold">
                Just drag the car you want to change here, or pick one from the
                list.
              </div>
            </div>
          </div>
                      <div className="w-full md:w-[340px] border-primary border rounded-sm">
              <div className="bg-primary px-2.5 py-[5px] text-sm font-semibold text-white">
                Available Car List
              </div>
              <div className="max-h-[250px] md:max-h-none overflow-y-auto">
                {AvailableCars.map((item, index) => {
                  if (isMobile || isTablet) {
                    return (
                      <div
                        key={index}
                        className={`flex items-start gap-3 p-3 border-b border-border ${item == PreCarForChange ? 'bg-white/5' : ''}`}
                        onClick={() => setPreCarForChange(item)}
                      >
                        <img src="/icons/camera.png" className="w-6 h-6 object-contain mt-1" />
                        <div className="flex-1">
                          <div className="font-semibold text-sm">{item.name}</div>
                          <div className="flex items-center gap-2 mt-2">
                            <div className="border-primary text-xs text-primary border rounded-sm px-1">A</div>
                            <div className="border-primary text-xs text-primary border rounded-sm px-3">{item.years || '2021-2023'}</div>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <CarAvailableListItem
                      key={index}
                      CarItem={item}
                      isSelect={item == PreCarForChange}
                      onDropItem={(value) => {
                        setPreCarForChange(value);
                      }}
                    />
                  );
                })}
              </div>
            </div>
        </div>
        <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-4 mt-4 px-4 sm:px-0 sm:mx-auto">
          <CustomButton
            fontWeight="600"
            text="Cancel"
            bgColor="white"
            textColor="var(--foreground)"
            borderColor="var(--border)"
            onClick={() => {
              setChangeCarState(false);
              setPreCarForChange(null);
            }}
          />
          <CustomButton
            fontWeight="600"
            text="Change car"
            bgColor="var(--blue)"
            borderColor="var(--blue)"
            leftIconPath="/icons/swap-white.png"
            onClick={handleChangeCar}
          />
        </div>
      </motion.div>
    );
  };
  const ContractDetailItem = selectedSchedule ? {
    contractType: selectedContractType,
    contractNumber: `${CarArray[selectedSchedule.carIndex]?.name} - ทะเบียน ${CarArray[selectedSchedule.carIndex]?.licensePlate}`,

    customerInformation: {
      customerName: selectedSchedule.customerInfo?.name || "ABC DFG",
      email: selectedSchedule.customerInfo?.email || "ABC@DFG.com",
      mobileNumber: selectedSchedule.customerInfo?.phone || "+6600-000-0000",
    },

    address: {
      houseNumber: "123",
      villageMoo: "7",
      alleyLaneSoi: "Prachauthit 90",
      subdistrict: "Thungkru",
      district: "Bangmod",
      province: "Bangkok",
    },

    identificationDocuments: {
      documentType: "Thai ID Card",
      documentNumber: selectedSchedule.customerInfo?.idCard || "1-2345-67891-2-34",
      drivingLicense: {
        licenseNumber: "12345678",
        expiryDate: "01 July 2024",
      },
    },

    rentalInformation: {
      pickupDate: selectedSchedule.bookingInfo?.pickupDate || "01 July 2025",
      returnDate: selectedSchedule.bookingInfo?.returnDate || "05 July 2025",
      pickupTime: selectedSchedule.bookingInfo?.pickupTime || "08:00",
      returnTime: selectedSchedule.bookingInfo?.returnTime || "18:00",
      pickupAddress: selectedSchedule.bookingInfo?.pickupAddress || "กรุงเทพมหานคร",
      returnAddress: selectedSchedule.bookingInfo?.returnAddress || "กรุงเทพมหานคร",
      note: selectedSchedule.bookingInfo?.note || "",
    },

    serviceFee: {
      rentalDurationDays: selectedSchedule.paymentInfo?.totalDays || 5,
      dailyRate: selectedSchedule.paymentInfo?.dailyRate || 1000,
      depositNotInPrice: selectedSchedule.paymentInfo?.deposit || 5000,
      deliveryFee: selectedSchedule.paymentInfo?.deliveryFee || 0,
    },

    summary: {
      rentalDurationAmount: selectedSchedule.paymentInfo?.totalAmount || 5000,
      deliveryFeeAmount: selectedSchedule.paymentInfo?.deliveryFee || 0,
      total: (selectedSchedule.paymentInfo?.totalAmount || 5000) + (selectedSchedule.paymentInfo?.deliveryFee || 0),
      depositPayUponVehiclePickup: selectedSchedule.paymentInfo?.deposit || 5000,
    },
  } : {
    contractType: "Thai Contract",
    contractNumber: "TOYOTA CAMRY - ทะเบียน กข-1234",
    customerInformation: {
      customerName: "ABC DFG",
      email: "ABC@DFG.com",
      mobileNumber: "+6600-000-0000",
    },
    address: {
      houseNumber: "123",
      villageMoo: "7",
      alleyLaneSoi: "Prachauthit 90",
      subdistrict: "Thungkru",
      district: "Bangmod",
      province: "Bangkok",
    },
    identificationDocuments: {
      documentType: "Thai ID Card",
      documentNumber: "1-2345-67891-2-34",
      drivingLicense: {
        licenseNumber: "12345678",
        expiryDate: "01 July 2024",
      },
    },
    rentalInformation: {
      pickupDate: "01 July 2025",
      returnDate: "05 July 2025",
      pickupTime: "08:00",
      returnTime: "18:00",
      pickupAddress: "กรุงเทพมหานคร",
      returnAddress: "กรุงเทพมหานคร",
      note: "",
    },
    serviceFee: {
      rentalDurationDays: 5,
      dailyRate: 1200,
      depositNotInPrice: 5000,
      deliveryFee: 0,
    },
    summary: {
      rentalDurationAmount: 6000,
      deliveryFeeAmount: 0,
      total: 6000,
      depositPayUponVehiclePickup: 5000,
    },
  };
  return (
    <div>
      <HeaderReservations />
      <div className="p-6 flex flex-col gap-6">
        <div className="bg-white shadow rounded-xl p-3.5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-0">
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center w-full md:w-auto">
            <div className="flex flex-row justify-between items-center w-full md:w-auto">
              <div className="text-xl font-semibold">Schedule</div>
              <div className="md:hidden">
                <CustomButton
                  text="New Schedule"
                  leftIconPath={"/icons/add.png"}
                  onClick={() => {
                    setAddNewScheduleState(true);
                  }}
                />
              </div>
            </div>
            <div className="flex flex-row flex-wrap gap-4 md:gap-6 items-center">
              <SwitchSunMoonButton />
              <CustomButton
                text="Today"
                fontWeight="600"
                textColor="var(--primary)"
                bgColor="transparent"
                rightIconPath={"/icons/calendar-outline.png"}
                onClick={() => {
                  setselectedDate(new Date());
                }}
              />
              <div className="flex flex-row items-center gap-2.5">
                <div className="flex flex-row gap-2.5">
                  <img
                    src="/icons/arrow-circle-left.png"
                    className="w-5 object-contain active:opacity-70 cursor-pointer"
                    onClick={() => {
                      setselectedDate(subMonths(selectedDate, 1));
                    }}
                  />
                  <img
                    src="/icons/arrow-circle-right.png"
                    className="w-5 object-contain active:opacity-70 cursor-pointer"
                    onClick={() => {
                      setselectedDate(addMonths(selectedDate, 1));
                    }}
                  />
                </div>
                <div className="text-lg font-medium">
                  {convertDateToMonthYear(selectedDate)}
                </div>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <CustomButton
              text="New Schedule"
              leftIconPath={"/icons/add.png"}
              onClick={() => {
                setAddNewScheduleState(true);
              }}
            />
          </div>
        </div>
        <div className="bg-white shadow rounded-xl flex flex-col ">
          <div className="flex flex-row ">
            <div>
              <div className="w-[240px] px-6 py-3 border-border border-b border-r flex flex-col gap-3">
                <CustomButton
                  text="Add car"
                  leftIconPath={"/icons/add.png"}
                  paddingVertical={6}
                  width={isMobile || isTablet ? "120px" : undefined}
                />
                <div className="flex flex-row items-center gap-3">
                  <div className="font-semibold">View</div>
                  <CustomDropdown
                    placeholder="All"
                    bgColor="white"
                    borderColor="var(--primary)"
                    textColor="var(--primary)"
                    width={isMobile || isTablet ? "120px" : "100%"}
                    fontWeight="600"
                    paddingVertical={6}
                    rightIconPath={"/icons/arrow-down.png"}
                    data={[
                      {
                        value: "All",
                        title: "All",
                      },
                    ]}
                    value={viewType}
                    onValueChange={setviewType}
                  />
                </div>
              </div>
              <div className="w-[240px] border-r border-border flex flex-col mb-2.5 px-2.5 ">
                {CarArray.map((item, index) => {
                  return (
                    <CarScheduleListItem
                      CarItem={item}
                      key={index}
                      onDropItem={(value) => {
                        setPreCarForChange(value);
                      }}
                    />
                    // <div
                    //   key={index}
                    //   className="h-15 flex flex-row gap-1.5 items-center"
                    // >
                    //   <div>
                    //     <img
                    //       src="/icons/camera.png"
                    //       className="w-5 object-contain"
                    //     />
                    //   </div>
                    //   <div className="border-primary text-primary border rounded-sm px-1">
                    //     {item.owner[0]}
                    //   </div>
                    //   <div className="flex-1">{item.name}</div>
                    //   <div className="border-primary text-primary border rounded-sm px-1">
                    //     {item.years}
                    //   </div>
                    // </div>
                  );
                })}
              </div>
            </div>

            {/* <CalendarGrid /> */}
            <CalendarGridTest
              CalendarData={CalendarData}
              CarArray={CarArray}
              DateArray={DateArray}
              onDataChange={setScheduleData}
            />
          </div>
        </div>
        <div className="bg-white shadow rounded-xl ">
          {AddNewScheduleState
            ? AddNewSchedule()
            : ChangeCarState
            ? ChangeCarDND()
            : selectedSchedule
            ? ViewDetailSchedule()
            : ScheduleList()}
        </div>
      </div>
      <AlertConfirm />
      {showContract ? (
        <motion.div
          className="bg-black/50 fixed z-[100000] h-screen w-screen p-5 top-0 left-0 flex flex-col justify-center items-center "
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
        >
          <ContractDetailBox
            item={ContractDetailItem}
            onClose={() => {
              setshowContract(false);
            }}
          />
        </motion.div>
      ) : null}
    </div>
  );
}
