import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import AppRoutes from "../routes/AppRoutes";
import "./App.css";

export default function App() {
  return <>
    <Navbar />
    <main className="page-wrapper"><AppRoutes /></main>
    <Footer />
  </>;
}
