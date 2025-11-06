import React from "react";
import {motion} from "framer-motion";
const [scrolled,setScrolled ]=useState(false);

export default function Header() {
  return (
    <motion.header
    initial={{y:-100}}
    animate={{y:0}}
    transition={{duration:0.6,ease:"easeOut"}}
    className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-gray-100/20 bg-transparent${scrolled?"bg-white/30 backdrop-blur-md shadow-md":"bg-transparent"}`}
    >

      <div className="max-w-7xl mx-auto ">

      </div>
    </motion.header>
  )
}
