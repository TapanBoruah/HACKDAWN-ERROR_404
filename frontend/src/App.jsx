import React, { useState,useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "./components/Header.jsx";
import GlobalBg from "./components/GlobalBg.jsx";

function MainContent() {
  const location = useLocation();
  const[prevPath,setPrevPath]=useState(location.pathname);

  useEffect(() => {
    if(prevPath==="/" && location.pathname!=="/"){
    setIsRouteLoading(true);
    if(location.pathname==="/login"){
      setIsRouteLoading(false);
    }
    if(location.pathname==="/register"){
      setIsRouteLoading(false);
    }
    const timer = setTimeout(() => setIsRouteLoading(false), 2500); 
    return () => clearTimeout(timer);
    }
    setPrevPath(location.pathname);
  }, [location.pathname]);

  return (
    <>
      
        <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full"
        >
        
        <Routes location={location}>
          <Route
            path="/"
            element={
              <>
                <GlobalBg/>
                <Header />
              
              </>
            }
            />

        </Routes>
      </motion.div>
    
    </>
  );
}

export default function App() {

  return (
    <>
        <Router>
          <MainContent />
        </Router>
  
    </>
  );
}
