import React from "react";
import "./index.css";

// Sabhi imports Capital letters ke saath
import Navbar from "./Navbar";
import Hero from "./Hero";
import ServiceStrip from "./ServiceStrip";
import FeatureSection from "./FeatureSection";
import Partners from "./Partners";
import CTAContainer from "./CTAContainer"; // Agar ye file alag hai
import Newsletter from "./Newsletter";
import Footer from "./Footer";

function App() {
  return (
    <div className="bg-[#f8fbff] min-h-screen overflow-x-hidden font-sans">

      {/* Tailwind Status Check */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
         <h1 className="text-red-500 text-xs font-bold text-center py-2 uppercase tracking-widest">
           Tailwind Engine Active
         </h1>
      </div>

      <Navbar />
      
      <main className="max-w-[1440px] mx-auto">
        <Hero />
        <ServiceStrip />
        <FeatureSection />
        <Partners />
        {/* Agar CTAContainer Newsletter se alag hai to dono rakhein */}
        <CTAContainer /> 
        <Newsletter />
      </main>

      <Footer />

    </div>
  );
}

export default App;