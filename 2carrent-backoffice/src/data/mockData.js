// Mock data สำหรับระบบจองรถ

export const mockCars = [
  {
    id: 1,
    img: "/temp/car.png",
    name: "TOYOTA CAMRY",
    years: "2022-2024",
    owner: "Admin A",
    licensePlate: "กข-1234",
    status: "available",
    dailyRate: 1200,
    deposit: 5000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "#FA7976"
  },
  {
    id: 2,
    img: "/temp/car.png",
    name: "HONDA CIVIC",
    years: "2021-2023",
    owner: "Admin B",
    licensePlate: "กข-5678",
    status: "available",
    dailyRate: 1000,
    deposit: 4000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "#57CAEB"
  },
  {
    id: 3,
    img: "/temp/car.png",
    name: "TOYOTA FORTUNER",
    years: "2023-2024",
    owner: "Admin C",
    licensePlate: "กข-9012",
    status: "available",
    dailyRate: 1500,
    deposit: 6000,
    fuelType: "Diesel",
    transmission: "Automatic",
    seats: 7,
    color: "#33B679"
  },
  {
    id: 4,
    img: "/temp/car.png",
    name: "ISUZU D-MAX",
    years: "2022-2023",
    owner: "Admin D",
    licensePlate: "กข-3456",
    status: "available",
    dailyRate: 1300,
    deposit: 5000,
    fuelType: "Diesel",
    transmission: "Automatic",
    seats: 5,
    color: "#FFB347"
  },
  {
    id: 5,
    img: "/temp/car.png",
    name: "MAZDA CX-5",
    years: "2021-2023",
    owner: "Admin E",
    licensePlate: "กข-7890",
    status: "available",
    dailyRate: 1400,
    deposit: 5500,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "#FF6B6B"
  },
  {
    id: 6,
    img: "/temp/car.png",
    name: "NISSAN ALMERA",
    years: "2022-2024",
    owner: "Admin F",
    licensePlate: "กข-2345",
    status: "available",
    dailyRate: 900,
    deposit: 3500,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "#4ECDC4"
  },
  {
    id: 7,
    img: "/temp/car.png",
    name: "MITSUBISHI TRITON",
    years: "2023-2024",
    owner: "Admin G",
    licensePlate: "กข-6789",
    status: "available",
    dailyRate: 1600,
    deposit: 7000,
    fuelType: "Diesel",
    transmission: "Automatic",
    seats: 5,
    color: "#45B7D1"
  },
];

export const mockCustomers = [
  {
    id: 1,
    name: "สมชาย ใจดี",
    email: "somchai@email.com",
    phone: "+66-81-234-5678",
    idCard: "1-2345-67890-12-3",
    address: {
      houseNumber: "123",
      villageMoo: "7",
      alleyLaneSoi: "Prachauthit 90",
      subdistrict: "Thungkru",
      district: "Bangmod",
      province: "Bangkok",
    },
    drivingLicense: {
      licenseNumber: "12345678",
      expiryDate: "01 July 2024",
    }
  },
  {
    id: 2,
    name: "สมหญิง รักดี",
    email: "somying@email.com",
    phone: "+66-82-345-6789",
    idCard: "2-3456-78901-23-4",
    address: {
      houseNumber: "456",
      villageMoo: "12",
      alleyLaneSoi: "Sukhumvit 101",
      subdistrict: "Bangna",
      district: "Bangna",
      province: "Bangkok",
    },
    drivingLicense: {
      licenseNumber: "23456789",
      expiryDate: "15 August 2024",
    }
  },
  {
    id: 3,
    name: "สมศักดิ์ มั่นคง",
    email: "somsak@email.com",
    phone: "+66-83-456-7890",
    idCard: "3-4567-89012-34-5",
    address: {
      houseNumber: "789",
      villageMoo: "3",
      alleyLaneSoi: "Ladphrao 87",
      subdistrict: "Wangthonglang",
      district: "Wangthonglang",
      province: "Bangkok",
    },
    drivingLicense: {
      licenseNumber: "34567890",
      expiryDate: "20 September 2024",
    }
  },
  {
    id: 4,
    name: "สมปอง สุขใจ",
    email: "sompong@email.com",
    phone: "+66-84-567-8901",
    idCard: "4-5678-90123-45-6",
    address: {
      houseNumber: "321",
      villageMoo: "15",
      alleyLaneSoi: "Ratchadaphisek 24",
      subdistrict: "Huaykwang",
      district: "Huaykwang",
      province: "Bangkok",
    },
    drivingLicense: {
      licenseNumber: "45678901",
      expiryDate: "10 October 2024",
    }
  },
  {
    id: 5,
    name: "สมศรี ดีงาม",
    email: "somsri@email.com",
    phone: "+66-85-678-9012",
    idCard: "5-6789-01234-56-7",
    address: {
      houseNumber: "654",
      villageMoo: "8",
      alleyLaneSoi: "Sathorn 12",
      subdistrict: "Sathorn",
      district: "Sathorn",
      province: "Bangkok",
    },
    drivingLicense: {
      licenseNumber: "56789012",
      expiryDate: "25 November 2024",
    }
  }
];

export const mockBookings = [
  {
    id: 1,
    img: "/temp/avatar.png",
    name: "BK01-สมชาย ใจดี-22082025-BKK-2Car",
    color: "#FA7976",
    carIndex: 0,
    startDay: 1,
    endDay: 3,
    status: "confirmed",
    customerInfo: {
      name: "สมชาย ใจดี",
      email: "somchai@email.com",
      phone: "+66-81-234-5678",
      idCard: "1-2345-67890-12-3"
    },
    bookingInfo: {
      pickupDate: "2024-01-01",
      returnDate: "2024-01-03",
      pickupTime: "08:00",
      returnTime: "18:00",
      pickupAddress: "กรุงเทพมหานคร",
      returnAddress: "กรุงเทพมหานคร",
      note: "ต้องการรถสำหรับเดินทางไปต่างจังหวัด"
    },
    paymentInfo: {
      dailyRate: 1200,
      totalDays: 3,
      totalAmount: 3600,
      deposit: 5000,
      deliveryFee: 0
    }
  },
  {
    id: 2,
    img: "/temp/avatar.png",
    name: "BK02-สมหญิง รักดี-22082025-DMK-2Car",
    color: "#57CAEB",
    carIndex: 2,
    startDay: 2,
    endDay: 5,
    status: "confirmed",
    customerInfo: {
      name: "สมหญิง รักดี",
      email: "somying@email.com",
      phone: "+66-82-345-6789",
      idCard: "2-3456-78901-23-4"
    },
    bookingInfo: {
      pickupDate: "2024-01-02",
      returnDate: "2024-01-05",
      pickupTime: "09:00",
      returnTime: "17:00",
      pickupAddress: "เชียงใหม่",
      returnAddress: "เชียงใหม่",
      note: "สำหรับครอบครัวเดินทาง"
    },
    paymentInfo: {
      dailyRate: 1500,
      totalDays: 4,
      totalAmount: 6000,
      deposit: 6000,
      deliveryFee: 200
    }
  },
  {
    id: 3,
    img: "/temp/avatar.png",
    name: "BK03-สมศักดิ์ มั่นคง-22082025-HDY-2Car",
    color: "#33B679",
    carIndex: 4,
    startDay: 3,
    endDay: 9,
    status: "confirmed",
    customerInfo: {
      name: "สมศักดิ์ มั่นคง",
      email: "somsak@email.com",
      phone: "+66-83-456-7890",
      idCard: "3-4567-89012-34-5"
    },
    bookingInfo: {
      pickupDate: "2024-01-03",
      returnDate: "2024-01-09",
      pickupTime: "10:00",
      returnTime: "16:00",
      pickupAddress: "ภูเก็ต",
      returnAddress: "ภูเก็ต",
      note: "สำหรับงานธุรกิจ"
    },
    paymentInfo: {
      dailyRate: 1400,
      totalDays: 7,
      totalAmount: 9800,
      deposit: 5500,
      deliveryFee: 300
    }
  },
  {
    id: 4,
    img: "/temp/avatar.png",
    name: "BK04-สมปอง สุขใจ-22082025-PAT-2Car",
    color: "#FFB347",
    carIndex: 1,
    startDay: 5,
    endDay: 7,
    status: "pending",
    customerInfo: {
      name: "สมปอง สุขใจ",
      email: "sompong@email.com",
      phone: "+66-84-567-8901",
      idCard: "4-5678-90123-45-6"
    },
    bookingInfo: {
      pickupDate: "2024-01-05",
      returnDate: "2024-01-07",
      pickupTime: "08:30",
      returnTime: "18:30",
      pickupAddress: "พัทยา",
      returnAddress: "พัทยา",
      note: "สำหรับพักผ่อน"
    },
    paymentInfo: {
      dailyRate: 1000,
      totalDays: 3,
      totalAmount: 3000,
      deposit: 4000,
      deliveryFee: 150
    }
  },
  {
    id: 5,
    img: "/temp/avatar.png",
    name: "BK05-สมศรี ดีงาม-22082025-HDY-2Car",
    color: "#FF6B6B",
    carIndex: 3,
    startDay: 6,
    endDay: 8,
    status: "confirmed",
    customerInfo: {
      name: "สมศรี ดีงาม",
      email: "somsri@email.com",
      phone: "+66-85-678-9012",
      idCard: "5-6789-01234-56-7"
    },
    bookingInfo: {
      pickupDate: "2024-01-06",
      returnDate: "2024-01-08",
      pickupTime: "09:30",
      returnTime: "17:30",
      pickupAddress: "หาดใหญ่",
      returnAddress: "หาดใหญ่",
      note: "สำหรับเดินทางไปเยี่ยมญาติ"
    },
    paymentInfo: {
      dailyRate: 1300,
      totalDays: 3,
      totalAmount: 3900,
      deposit: 5000,
      deliveryFee: 250
    }
  }
];

export const mockAvailableCars = [
  { id: 1, name: "TOYOTA CAMRY", licensePlate: "กข-1234", status: "available" },
  { id: 2, name: "HONDA CIVIC", licensePlate: "กข-5678", status: "available" },
  { id: 3, name: "TOYOTA FORTUNER", licensePlate: "กข-9012", status: "available" },
  { id: 4, name: "ISUZU D-MAX", licensePlate: "กข-3456", status: "available" },
  { id: 5, name: "MAZDA CX-5", licensePlate: "กข-7890", status: "available" },
  { id: 6, name: "NISSAN ALMERA", licensePlate: "กข-2345", status: "available" },
  { id: 7, name: "MITSUBISHI TRITON", licensePlate: "กข-6789", status: "available" },
];

export const mockContractTemplates = {
  thai: {
    title: "สัญญาเช่ารถยนต์",
    terms: [
      "ผู้เช่าต้องมีอายุ 21 ปีขึ้นไป",
      "ต้องมีใบขับขี่ที่ยังไม่หมดอายุ",
      "ต้องมีบัตรประชาชนหรือหนังสือเดินทาง",
      "ห้ามสูบบุหรี่ในรถ",
      "ห้ามนำสัตว์เลี้ยงขึ้นรถ",
      "ต้องคืนรถในสภาพเดิม",
      "หากเกิดอุบัติเหตุต้องแจ้งทันที"
    ]
  },
  english: {
    title: "Car Rental Agreement",
    terms: [
      "Renter must be 21 years or older",
      "Must have valid driver's license",
      "Must have ID card or passport",
      "No smoking in the vehicle",
      "No pets allowed in the vehicle",
      "Vehicle must be returned in original condition",
      "Accidents must be reported immediately"
    ]
  }
};

export const mockLocations = [
  "กรุงเทพมหานคร",
  "เชียงใหม่",
  "ภูเก็ต",
  "พัทยา",
  "หาดใหญ่",
  "ขอนแก่น",
  "นครราชสีมา",
  "อุบลราชธานี",
  "สงขลา",
  "นครศรีธรรมราช"
];

export const mockTimeSlots = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "12:00", "12:30", "13:00", "13:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30"
];
