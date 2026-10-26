/* Central URL-to-page registry for FitAccess. */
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
import NotFoundPage from "../pages/NotFoundPage/NotFoundPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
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
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
