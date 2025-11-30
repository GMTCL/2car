
interface ContractDataType {
  // Header Section
  contractType: 'Thai Contract' | 'English Contract'; // จาก Radio button "Thai Contract" / "English Contract"
  contractNumber: string; // เช่น "TOYOTA XXX - ทะเบียน 123-456"
  // Customer Information Section
  customerInformation: {
    customerName: string; // "ABC DFG"
    email: string; // "ABC@DFG.com"
    mobileNumber: string; // "+6600-000-0000"
  };

  // Address Section
  address: {
    houseNumber: string; // "123"
    villageMoo: string; // "7"
    alleyLaneSoi: string; // "Prachauthit 90"
    subdistrict: string; // "Thungkru"
    district: string; // "Bangmod"
    province: string; // "Bangkok"
  };

  // Identification Documents Section
  identificationDocuments: {
    documentType: 'Thai ID Card' | 'Passport'; // จาก Radio button "Thai ID Card" / "Passport"
    documentNumber: string; // "1-2345-67891-2-34"
    drivingLicense: {
      licenseNumber: string; // "12345678"
      expiryDate: string; // "01 July 2014" (พิจารณาใช้ Date object ถ้ามีการคำนวณ)
    };
  };

  // Rental Information Section
  rentalInformation: {
    pickupDate: string; // "01 July 2025" (พิจารณาใช้ Date object)
    returnDate: string; // "05 July 2025" (พิจารณาใช้ Date object)
    pickupTime: string; // "08:00"
    returnTime: string; // "18:00"
    pickupAddress: string; // "City delivery"
    returnAddress: string; // "City delivery"
    note: string; // ส่วนของ "Note"
  };

  // Service Fee Section
  serviceFee: {
    rentalDurationDays: number; // "5 days" -> 5 (ถ้ามีการคำนวณ)
    dailyRate: number; // "1000 Bath" -> 1000
    depositNotInPrice: number; // "5000 Bath" -> 5000
    deliveryFee: number; // "0 Bath" -> 0
  };

  // Summary Section (อาจจะคำนวณจากข้อมูลข้างบน)
  summary: {
    rentalDurationAmount: number; // "5000 Bath" (5 days x 1000 Bath/day) -> 5000
    deliveryFeeAmount: number; // "0 Bath" -> 0
    total: number; // "5000 Bath" -> 5000
    depositPayUponVehiclePickup: number; // "5000 Bath" -> 5000
  };
}