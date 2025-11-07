import { motion } from "framer-motion";
import React from "react";

export default function AutoSlideGallery({ images = [] }) {
  return (
    <div className="overflow-hidden w-full py-4">
      <motion.div
        className="flex gap-4"
        animate={{
          x: ["0%", "-100%"], 
        }}
        transition={{
          repeat: Infinity,
          duration: images.length * 3, 
          ease: "linear",
        }}
      >
        {/* Duplicate list for infinite loop illusion */}
        {[...images, ...images].map((img, i) => (
          <motion.img
            key={i}
            src={img}
            alt={`slide-${i}`}
            className="w-72 h-60 object-cover rounded-xl shadow-lg shrink-0"
          />
        ))}
      </motion.div>
    </div>
  );
}
