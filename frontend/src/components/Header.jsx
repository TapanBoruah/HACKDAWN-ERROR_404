import React from "react";
import {motion} from "framer-motion";
const [scrolled,setScrolled ]=useState(false);

const navLink=[
    {name:"Home",href:"#home",type:"scroll"},
    {name:"About",href:"#about",type:"scroll"},
    {name:"Culture",href:"#culture",type:"scroll"},
    {name:"Login",href:"#login",type:"scroll"},
    {name:"Register",href:"register",type:"scroll"}
]

export default function Header() {
  return (
    <motion.header
    initial={{y:-100}}
    animate={{y:0}}
    transition={{duration:0.6,ease:"easeOut"}}
    className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-gray-100/20 bg-transparent${scrolled?"bg-white/30 backdrop-blur-md shadow-md":"bg-transparent"}`}
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex justify-betweens items-center">
        <div className="flex items-center space-x-2"> <img src="/jaapi.png" alt="" className="w-20 object-cover"/> </div>
        <nav className="flex space-x-6 text-xl text-white-500 font-medium ">
        
        </nav>

      </div>
    </motion.header>
  )
}
