
import { motion } from "framer-motion";
import React from "react";



export default function Hero() {
  
  return (
    <section
      id="home"
      className="flex flex-col justify-center items-center text-center h-screen relative"
    >
      <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/60" />
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="text-6xl font-bold text-white z-10"
      >
        Explore the Hidden Beauty of Northeast India 🌿
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1.2 }}
        className="mt-6 text-xl text-gray-200 max-w-2xl z-10"
      >
        A journey through nature, culture, and heritage — all in one place.
      </motion.p>
      <motion.button
        initial={{opacity:0}}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 1.2 }}
        whileHover={{scale:1.2,backgroundColor:"#16a34a"}}
        whileTap={{type:"string",stiffness:200}}
        onClick={()=>document.getElementById("states").scrollIntoView({behavior:"smooth"})}
        className="relative mt-8 px-6 py-2 bg-green-600 text-white font-semibold rounded-xl shadow-lg"
      >
        Explore Now
      </motion.button>
    </section>
  );
}
