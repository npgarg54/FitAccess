import React, { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import LandingPage from "../pages/LandingPage/LandingPage";
import AuthPage from "../pages/AuthPage/AuthPage";
import MembershipsPage from "../pages/MembershipsPage/MembershipsPage";
import StorePage from "../pages/StorePage/StorePage";
import LocationsPage from "../pages/LocationsPage/LocationsPage";
import ReviewsPage from "../pages/ReviewsPage/ReviewsPage";
import AccountPage from "../pages/AccountPage/AccountPage";
import ProfileEditPage from "../pages/ProfileEditPage/ProfileEditPage";
import QrAttendance from "../pages/QrAttendance/QrAttendance";

export default function AppRoutes() {
  const location = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [location.pathname]);
  return <Routes>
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
  </Routes>;
}
