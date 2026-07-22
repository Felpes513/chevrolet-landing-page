import { Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Vehicles from "./components/Vehicles/Vehicles";
import PostSale from "./components/PostSale/PostSale";
import Location from "./components/Location/Location";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop";

import SparkPage from "./pages/Spark/SparkPage";
import CamaroPage from "./pages/Camaro/CamaroPage";

import "./App.css";

function HomePage() {
  return (
    <>
      <Hero />
      <Vehicles />
      <PostSale />
      <Location />
      <Footer />
    </>
  );
}

function App() {
  return (
    <main className="app">
      <ScrollToTop />
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/veiculos/spark" element={<SparkPage />} />
        <Route path="/veiculos/camaro" element={<CamaroPage />} />
      </Routes>
    </main>
  );
}

export default App;