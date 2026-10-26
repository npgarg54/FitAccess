import React from "react";
import { AppProvider, useApp } from "../context/AppContext";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import AppRoutes from "../routes/AppRoutes";
import CartDrawer from "../components/CartDrawer/CartDrawer";
import Toast from "../components/Toast/Toast";
import "./App.css";

function AppShell() {
  const { theme } = useApp();
  return <div className={theme === "light" ? "app-shell light-theme" : "app-shell dark-theme"}>
    <Navbar />
    <main className="page-wrapper"><AppRoutes /></main>
    <Footer />
    <CartDrawer />
    <Toast />
  </div>;
}

export default function App() {
  return <AppProvider><AppShell /></AppProvider>;
}
