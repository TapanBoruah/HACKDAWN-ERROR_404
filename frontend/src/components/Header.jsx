import React,{useState,useEffect} from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Header() {

    const [scrolled, setScrolled] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate=useNavigate();

    useEffect(()=>{
        const handleScroll=()=>{
            setScrolled(window.scrollY>50);
        };
        window.addEventListener("scroll",handleScroll);
        return()=>window.removeEventListener("scroll",handleScroll);
    },[]);
    useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);
  const handleLogout = () => {
     localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("email");
    setIsLoggedIn(false);
    setSidebarOpen(false);
    navigate("/login");
  };

  const handleNavClick = (e, href, type) => {
    if (type === "scroll") {
      e.preventDefault();
      const section = document.querySelector(href);
      if (section) section.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(href);
    }
  };

    const navLink = [
    { name: "Home", href: "#home", type: "scroll" },
    { name: "About", href: "#about", type: "scroll" },
    { name: "EcoMaps", href: "#maps", type: "scroll" },
    { name: "Culture", href: "#culture", type: "scroll" },
  ];
  const authLinks = isLoggedIn
    ? [
        { name: "Dashboard", href: "#", type: "dashboard" },
        { name: "Logout", href: "#", type: "logout" },
      ]
    : [
        { name: "Login", href: "/login", type: "route" },
        { name: "Register", href: "/register", type: "route" },
      ];
      return (
        <>
        <motion.header
        initial={{y:-100}}
        animate={{y:0}}
        transition={{duration:0.6,ease:"easeOut"}}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-gray-100/20 bg-transparent${scrolled?"bg-white/30 backdrop-blur-md shadow-md":"bg-transparent"}`}

        >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 py=4 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                    <img src="/jaapi.png" alt="" className="w-20 object-cover"/>
                </div>
                <nav className="flex space-x-6 text-xl text-white-500 font-medium ">
                {[...navLink,...authLinks].map((link) => (
                        <motion.button
                        key={link.name}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                  if (link.type === "dashboard") {
                    e.preventDefault();
                    setSidebarOpen(!sidebarOpen);
                  } else if (link.type === "logout") {
                    handleLogout();
                  } else {
                    handleNavClick(e, link.href, link.type);
                  }
                }}
                className="hover:text-green-500 transition-colors duration-200"
                        >
                            {link.name}
                        </motion.button>
                ))}
                </nav>
            </div>
            

        </motion.header>

      {sidebarOpen && (
        <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 120 }}
          className="fixed right-0 top-0 h-full w-80 bg-white shadow-2xl z-100000 p-6"
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Profile</h2>
            <button
              onClick={() => setSidebarOpen(false)}
              className="text-gray-500 hover:text-red-500"
              >
              ✖
            </button>
          </div>
        
        </motion.div>
      )}
      </>
    )
}


 