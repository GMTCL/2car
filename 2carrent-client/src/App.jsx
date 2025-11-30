import { Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { HelmetProvider } from 'react-helmet-async';
import AnimatedLayout from './layouts/MainLayout';
import { lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import CarsPage from './pages/CarsPage';
import ErrorBoundary from './components/common/ErrorBoundary';
// import './i18n.js' // Import i18n configuration

// Lazy-loaded components
const Home = lazy(() => import('./pages/Home'));
const CarListing = lazy(() => import('./pages/CarListing'));
const CarDetail = lazy(() => import('./pages/CarDetails'));
const Booking = lazy(() => import('./pages/Booking'));
const BookingSuccess = lazy(() => import('./pages/BookingSuccess'));
const About = lazy(() => import('./pages/About'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Profile = lazy(() => import('./pages/Profile'));
const CorporateRental = lazy(() => import('./pages/CorporateRental'));
const Contact = lazy(() => import('./pages/Contact'));
const MyBookings = lazy(() => import('./pages/MyBookings'));
const Articles = lazy(() => import('./pages/Articles'));
const ArticleDetail = lazy(() => import('./pages/ArticleDetail'));

// Loading component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-orange-500"></div>
  </div>
);

function App() {
  const location = useLocation();

  return (
    <HelmetProvider>
      <ErrorBoundary>
        <AuthProvider>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
            <Route path="/" element={<AnimatedLayout />}>
              <Route index element={
                <Suspense fallback={<PageLoader />}>
                  <Home />
                </Suspense>
              } />
              <Route path="/login" element={
                <Suspense fallback={<PageLoader />}>
                  <Login />
                </Suspense>
              } />
              <Route path="/register" element={
                <Suspense fallback={<PageLoader />}>
                  <Register />
                </Suspense>
              } />
              <Route path="/profile" element={
                <Suspense fallback={<PageLoader />}>
                  <Profile />
                </Suspense>
              } />
              <Route path="/my-bookings" element={
                <Suspense fallback={<PageLoader />}>
                  <MyBookings />
                </Suspense>
              } />
              <Route path="/corporate" element={
                <Suspense fallback={<PageLoader />}>
                  <CorporateRental />
                </Suspense>
              } />
              <Route path="/contact" element={
                <Suspense fallback={<PageLoader />}>
                  <Contact />
                </Suspense>
              } />
              <Route path="/cars" element={
                <Suspense fallback={<PageLoader />}>
                  <CarsPage />
                </Suspense>
              } />
              <Route path="/cars/:id" element={
                <Suspense fallback={<PageLoader />}>
                  <CarDetail />
                </Suspense>
              } />
              <Route path="/booking/:carId" element={
                <Suspense fallback={<PageLoader />}>
                  <Booking />
                </Suspense>
              } />
              <Route path="/booking-success" element={
                <Suspense fallback={<PageLoader />}>
                  <BookingSuccess />
                </Suspense>
              } />
              <Route path="/about" element={
                <Suspense fallback={<PageLoader />}>
                  <About />
                </Suspense>
              } />
              <Route path="/articles" element={
                <Suspense fallback={<PageLoader />}>
                  <Articles />
                </Suspense>
              } />
              <Route path="/articles/:slug" element={
                <Suspense fallback={<PageLoader />}>
                  <ArticleDetail />
                </Suspense>
              } />
              <Route path="*" element={
                <Suspense fallback={<PageLoader />}>
                  <NotFound />
                </Suspense>
              } />
            </Route>
          </Routes>
        </AnimatePresence>
      </AuthProvider>
    </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;