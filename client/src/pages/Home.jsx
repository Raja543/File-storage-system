import React from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Features from "../components/home/Features";
import Benefits from "../components/home/Benefits";
import Joinus from "../components/home/Joinus";
import Hero from "../components/home/Hero";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#070a09] flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Benefits />
        <Features />
        <Joinus />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
