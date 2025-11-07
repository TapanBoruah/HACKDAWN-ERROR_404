import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import RainCanvas from "../RainCanvas.jsx";
import Header from "../Header.jsx";
import Tabs from "../Tabs.jsx"


export default function StateDetailsPage({ details }) {
  const navigate = useNavigate();
  const { stateName } = useParams();

  const attractionRef = useRef(null);
  const cuisineRef = useRef(null);
  const hotelRef = useRef(null);

  const scroll = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = direction === "left" ? -400 : 400;
      ref.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const goToSection = (section) => {
    navigate(`/state/${stateName}/${section}`, { state: { details } });
  };

  return (
    
    <section className="w-full scroll-mt-14  text-gray-900 relative" style={{
      backgroundImage: "url('/bg.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "bottom",
      backgroundRepeat: "repeat",
    }}>
      <Header/>
      <RainCanvas/>
    
    <div className="absolute inset-0 bg-gray-500/60 z-0"></div>
    <div className="relative z-10 ">

      <div
        className="relative top-15 w-11/12 h-[60vh] flex items-center mx-auto rounded-4xl justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${details.banner})` }}
        >
        <div className="absolute inset-0 bg-gray-700/40 rounded-lg" />
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold text-white relative z-10 text-center"
          >
          {details.welcome}
        </motion.h1>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate(-1)}
          className="fixed top-20 left-6 bg-white/90 text-gray-800 px-4 py-2 rounded-full shadow-lg hover:bg-white"
          >
          ← Back
        </motion.button>
      </div>

      <motion.div 
      className="max-w-6xl mx-auto px-6 py-20"
      >
        <h2 className="text-3xl font-bold text-green-800 bg-gray-100 rounded-2xl p-4 mb-4">About</h2>
          <Tabs data={details.about} />
          
      </motion.div>

      <div className="max-w-6xl mx-auto px-6 py-10 relative">
        <h2 className="text-3xl font-bold  text-green-800 bg-gray-100 rounded-2xl p-4 mb-6">
          Attractions & Events
        </h2>


        <button
          onClick={() => scroll(attractionRef, "left")}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-green-100 z-10"
          >
          <ChevronLeft className="w-6 h-6 text-green-700" />
        </button>
        <button
          onClick={() => scroll(attractionRef, "right")}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-green-100 z-10"
          >
          <ChevronRight className="w-6 h-6 text-green-700" />
        </button>

        <div
          ref={attractionRef}
          className="flex overflow-x-auto space-x-6 pb-4 scroll-smooth scrollbar-hide"
          >
          {details.attractions.slice(0, 6).map((item, i) => (
            <div
            key={i}
            className="w-85 min-w-[280px] shrink-0 bg-white rounded-2xl shadow-lg p-4 transition-transform hover:scale-[1.03] ease-in-out duration-300"
            >
              <img
                src={item.image}
                alt={item.name}
                className="rounded-xl h-48 w-full object-cover min-w-[280px]"
                />
              <h3 className="text-xl font-semibold mt-2">{item.name}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
              <p className="text-green-700 font-medium mt-2">{item.event}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-2">
          <button
            onClick={() => navigate(`/state/${details.id}/attractions`)}
            className="text-white font-semibold hover:underline"
            >
            View All →
          </button>
        </div>
      </div>

      
      <div className="max-w-6xl mx-auto px-6 py-10 relative">
        <h2 className="text-3xl font-bold  text-green-800 bg-gray-100 rounded-2xl p-4 mb-6">Cuisine</h2>
       
        <button
          onClick={() => scroll(cuisineRef, "left")}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-green-100 z-10"
          >
          <ChevronLeft className="w-6 h-6 text-green-700" />
        </button>
        <button
          onClick={() => scroll(cuisineRef, "right")}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-green-100 z-10"
          >
          <ChevronRight className="w-6 h-6 text-green-700 " />
        </button>

        <div
          ref={cuisineRef}
          className="flex gap-6 overflow-x-auto pb-4"
          >
          {details.cuisines.map((item, i) => (
            <div
            key={i}
            className="min-w-[250px] bg-white rounded-2xl shadow-md p-4 transition-transform hover:scale-[1.03] ease-in-out duration-300"
            >
              <img
                src={item.image}
                alt={item.name}
                className="rounded-xl h-44 w-full object-cover"
                />
              <h3 className="text-lg font-semibold mt-2">{item.name}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

  
      <div className="max-w-6xl mx-auto px-6 py-10 relative">
        <h2 className="text-3xl font-bold  text-green-800 bg-gray-100 rounded-2xl p-4 mb-6">
          Hotels & Homestays
        </h2>

        <button
          onClick={() => scroll(hotelRef, "left")}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-green-100 z-10"
          >
          <ChevronLeft className="w-6 h-6 text-green-700" />
        </button>
        <button
          onClick={() => scroll(hotelRef, "right")}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-green-100 z-10"
          >
          <ChevronRight className="w-6 h-6 text-green-700" />
        </button>

        <div
          ref={hotelRef}
          className="flex gap-6 overflow-x-auto p-4"
          >
          {details.hotels.map((hotel, i) => (
            <div
            key={i}
            className={`min-w-[250px] p-4 rounded-2xl shadow-lg transition-transform hover:scale-[1.01] ease-in-out duration-300 ${
              hotel.status === "Full"
              ? "bg-red-100 border border-red-300"
              : "bg-green-100 border border-green-300"
            }`}
            >
              <img
                src={hotel.image}
                alt={hotel.name}
                className="rounded-xl h-44 w-full object-cover"
                />
              <h3 className="text-lg font-semibold mt-2">{hotel.name}</h3>
              <p
                className={`font-medium ${
                  hotel.status === "Full"
                  ? "text-red-600"
                  : "text-green-700"
                }`}
                >
                {hotel.status}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
  );
}
