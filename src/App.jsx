import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Toast from './components/Toast';
import AuthModal from './components/AuthModal';
import CartDrawer from './components/CartDrawer';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import MembershipsPage from './pages/MembershipsPage';
import StorePage from './pages/StorePage';
import LocationsPage from './pages/LocationsPage';
import ReviewsPage from './pages/ReviewsPage';

function App() {
  return (
    <AppProvider>
      <ScrollToTop />
      <Navbar />
      {/* page-wrapper pushes content below the fixed navbar */}
      <main className="page-wrapper">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/qr" element={<Dashboard />} />
          <Route path="/memberships" element={<MembershipsPage />} />
          <Route path="/store" element={<StorePage />} />
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
        </Routes>
      </main>
      <Footer />
      <AuthModal />
      <CartDrawer />
      <Toast />
    </AppProvider>
  );
}

export default App;
