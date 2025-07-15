import { useState, useCallback } from 'react';
import { api } from '../services/api';
import { honda } from '../../public/car-mock-popular/honda.png';
import { Toyota } from '../../public/car-mock-popular/Toyota-Fortuner.png';
import { BYD } from '../../public/car-mock-popular/BYD-Atto3.png';
// Mock data สำหรับตัวอย่าง
const mockCars = [
  {
    id: 1,
    name: 'Toyota Yaris',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=500&h=300',
    price: 1200,
    discount: 1000,
    type: 'sedan',
    transmission: 'อัตโนมัติ',
    fuel: 'เบนซิน',
    seats: 5,
    luggage: 2,
    featured: true,
  },
  {
    id: 2,
    name: 'Honda City',
    image: {honda},
    price: 1300,
    type: 'sedan',
    transmission: 'อัตโนมัติ',
    fuel: 'เบนซิน',
    seats: 5,
    luggage: 2,
    featured: true,
  },
  {
    id: 3,
    name: 'Toyota Fortuner',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=500&h=300',
    price: 2500,
    type: 'suv',
    transmission: 'อัตโนมัติ',
    fuel: 'ดีเซล',
    seats: 7,
    luggage: 4,
    featured: true,
  },
  {
    id: 4,
    name: 'Honda Jazz',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=500&h=300',
    price: 1100,
    type: 'sedan',
    transmission: 'อัตโนมัติ',
    fuel: 'เบนซิน',
    seats: 5,
    luggage: 2,
    featured: false,
  },
  {
    id: 5,
    name: 'Toyota Commuter',
    image: 'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?auto=format&fit=crop&w=500&h=300',
    price: 2800,
    type: 'van',
    transmission: 'อัตโนมัติ',
    fuel: 'ดีเซล',
    seats: 12,
    luggage: 6,
    featured: true,
  },
  {
    id: 6,
    name: 'Mercedes-Benz C-Class',
    image: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?auto=format&fit=crop&w=500&h=300',
    price: 4500,
    type: 'luxury',
    transmission: 'อัตโนมัติ',
    fuel: 'เบนซิน',
    seats: 5,
    luggage: 3,
    featured: true,
  },
  {
    id: 7,
    name: 'Ford Ranger',
    image: 'https://images.unsplash.com/photo-1571987502227-9231b837d92a?auto=format&fit=crop&w=500&h=300',
    price: 1800,
    type: 'pickup',
    transmission: 'อัตโนมัติ',
    fuel: 'ดีเซล',
    seats: 5,
    luggage: 4,
    featured: false,
  },
];

export const useCars = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ดึงรถยอดนิยม
  const getFeaturedCars = useCallback(async (type = 'all') => {
    setLoading(true);
    setError(null);
    
    try {
      // ในการใช้งานจริงจะเรียก API
      // const response = await api.get(`/cars/featured?type=${type}`);
      // return response.data;
      
      // จำลองการดึงข้อมูลสำหรับตัวอย่าง
      await new Promise(resolve => setTimeout(resolve, 500)); // จำลองความล่าช้าของเครือข่าย
      
      let filteredCars = mockCars.filter(car => car.featured);
      
      if (type !== 'all') {
        filteredCars = filteredCars.filter(car => car.type === type);
      }
      
      return filteredCars;
    } catch (err) {
      setError('เกิดข้อผิดพลาดในการโหลดข้อมูลรถยอดนิยม');
      console.error('Error fetching featured cars:', err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);
  
  // ค้นหารถตามเงื่อนไข
  const searchCars = useCallback(async (params) => {
    setLoading(true);
    setError(null);
    
    try {
      // ในการใช้งานจริงจะเรียก API
      // const response = await api.get('/cars/search', { params });
      // return response.data;
      
      // จำลองการค้นหาสำหรับตัวอย่าง
      await new Promise(resolve => setTimeout(resolve, 700)); // จำลองความล่าช้าของเครือข่าย
      
      let filteredCars = [...mockCars];
      
      if (params.type && params.type !== '') {
        filteredCars = filteredCars.filter(car => car.type === params.type);
      }
      
      if (params.minPrice) {
        filteredCars = filteredCars.filter(car => car.price >= params.minPrice);
      }
      
      if (params.maxPrice) {
        filteredCars = filteredCars.filter(car => car.price <= params.maxPrice);
      }
      
      return filteredCars;
    } catch (err) {
      setError('เกิดข้อผิดพลาดในการค้นหารถ');
      console.error('Error searching cars:', err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);
  
  // ดึงข้อมูลรถตาม ID
  const getCarById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    
    try {
      // ในการใช้งานจริงจะเรียก API
      // const response = await api.get(`/cars/${id}`);
      // return response.data;
      
      // จำลองการดึงข้อมูลสำหรับตัวอย่าง
      await new Promise(resolve => setTimeout(resolve, 500)); // จำลองความล่าช้าของเครือข่าย
      
      const car = mockCars.find(car => car.id === parseInt(id));
      
      if (!car) {
        throw new Error('ไม่พบรถที่ค้นหา');
      }
      
      return {
        ...car,
        description: `${car.name} เป็นรถ${car.type === 'sedan' ? 'เก๋ง' : car.type} ที่มีความสะดวกสบาย เหมาะสำหรับการเดินทางในเมืองและต่างจังหวัด รองรับผู้โดยสาร ${car.seats} คน พร้อมพื้นที่เก็บสัมภาระสำหรับกระเป๋า ${car.luggage} ใบ`,
        features: [
          'ระบบนำทาง GPS',
          'กล้องมองหลัง',
          'ระบบเบรค ABS',
          'ถุงลมนิรภัย',
          'เซ็นเซอร์จอดรถ',
          'ระบบเครื่องเสียงพร้อม Bluetooth',
          'ระบบปรับอากาศอัตโนมัติ',
          'พวงมาลัยมัลติฟังก์ชัน',
          'ที่ชาร์จ USB',
        ],
        images: [
          car.image,
          'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=800&h=480',
          'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&h=480',
        ],
        year: 2023,
      };
    } catch (err) {
      setError('เกิดข้อผิดพลาดในการโหลดข้อมูลรถ');
      console.error('Error fetching car details:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    getFeaturedCars,
    searchCars,
    getCarById
  };
};