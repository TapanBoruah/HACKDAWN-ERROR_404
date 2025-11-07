// import { motion, useScroll, useTransform } from "framer-motion";
// import React,{ useRef } from "react";

// const Hero = () => {
//   const ref = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start start", "end start"],
//   });

//   // Parallax effect for background
//   const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
//   const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

//   return (
//     <section
//       ref={ref}
//       className="relative h-screen flex items-center justify-center overflow-hidden"
//     >
//       {/* Background Image with Motion */}
//       <motion.div
//         className="absolute inset-0 bg-cover bg-center"
//         style={{
//           backgroundImage:
//             "url('/bg.jpg')",
//           y,
//           scale,
//         }}
//         initial={{ scale: 1.1 }}
//        animate={{ scale: 1 }}
//        transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
//       ></motion.div>

//       {/* Overlay for dark shade */}
//       <div className="absolute inset-0 bg-black/30"></div>

//       {/* Text content */}
//       <motion.div
//         initial={{ opacity: 0, y: 60 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         className="relative text-center text-white px-6"
//       >
//         <h1 className="text-5xl sm:text-7xl font-extrabold drop-shadow-lg">
//           Discover Northeast India
//         </h1>
//         <p className="mt-4 text-lg sm:text-2xl text-gray-100">
//           Explore culture, nature, and traditions like never before.
//         </p>
//         <motion.a
//           href="#explore"
//           whileHover={{ scale: 1.1 }}
//           className="inline-block mt-8 bg-green-600 px-6 py-3 rounded-full font-semibold text-white shadow-lg hover:bg-green-500"
//         >
//           Explore Now
//         </motion.a>
//       </motion.div>
//     </section>
//   );
// };

// export default Hero;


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
