/* App.jsx: Global application shell, providers, shared layout, and overlays. */
import React from "react";
import { AppProvider } from "../context/AppContext";
import CartDrawer from "../components/CartDrawer/CartDrawer";
import Toast from "../components/Toast/Toast";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import AppRoutes from "../routes/AppRoutes";
import "./App.css";

/** Wrap all pages with shared state and the consistent FitAccess site chrome. */
export default function App() {
  return (
    <AppProvider>
      <>
        <Navbar />
        <main className="page-wrapper">
          <AppRoutes />
        </main>
        <Footer />
        <CartDrawer />
        <Toast />
      </>
    </AppProvider>
  );
}
