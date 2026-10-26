import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LandingPage from "../pages/LandingPage";
import AuthPage from "../pages/AuthPage";
import MembershipsPage from "../pages/MembershipsPage";
import StorePage from "../pages/StorePage";
import LocationsPage from "../pages/LocationsPage";
import ReviewsPage from "../pages/ReviewsPage";
import AccountPage from "../pages/AccountPage";
import ProfileEditPage from "../pages/ProfileEditPage";
import QrAttendance from "../pages/QrAttendance";
import "./App.css";

export default function App() {
  return <>
    <Navbar />
    <main className="page-wrapper">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/profile-edit" element={<ProfileEditPage />} />
        <Route path="/memberships" element={<MembershipsPage />} />
        <Route path="/store" element={<StorePage />} />
        <Route path="/locations" element={<LocationsPage />} />
        <Route path="/scan-pass" element={<QrAttendance />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </main>
    <Footer />
  </>;
}
