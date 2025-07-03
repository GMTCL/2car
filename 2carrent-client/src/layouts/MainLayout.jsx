import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import AnimatedPage from '../components/animation/AnimatedPage';
import FloatingSocialIcons from '../components/common/FloatingSocialIcons';

const AnimatedLayout = () => {
  const location = useLocation();

  // เลื่อนไปที่ตำแหน่งบนสุดของหน้าเมื่อเปลี่ยนหน้า
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <AnimatedPage key={location.pathname}>
            <Outlet />
          </AnimatedPage> 
        </AnimatePresence>
      </main>
      <Footer />
      <FloatingSocialIcons />
    </div>
  );
};

export default AnimatedLayout;