import React, { useState,useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "./components/Header.jsx";
import GlobalBg from "./components/GlobalBg.jsx";
import RainCanvas from "./components/RainCanvas.jsx";
import About from "./components/About.jsx";
import StatesTabs from "./components/state/StatesTabs.jsx";
import StateDetailsPage from "./components/state/StateDetails.jsx";
import Login from "./auth/Login.jsx";
import Register from "./auth/register.jsx";
import LoadingScreen from "./components/Loading.jsx";
import { stateDetails } from "./components/state/StateData.jsx";
import Hero from "./components/Hero.jsx"
import AttractionsPage from "./components/state/Attraction/AttractionPages.jsx";

function MainContent() {
  const location = useLocation();
  const [isRouteLoading, setIsRouteLoading] = useState(false);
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
                <GlobalBg />
                <RainCanvas />
                <Header />
                <Hero/>
                <About />
                <StatesTabs/>

              </>
            }
            />
          <Route path="/login" element={<Login/>} /> 
          <Route path="register" element={<Register/>} />
          <Route path="/states/assam" element={<StateDetailsPage details = {stateDetails.assam}/>} />
          <Route path="/states/nagaland" element={<StateDetailsPage details = {stateDetails.nagaland}/>} />
          <Route path="/states/manipur" element={<StateDetailsPage details = {stateDetails.manipur}/>} />
          <Route path="/states/arunachal" element={<StateDetailsPage details = {stateDetails.arunachal}/>} />
          <Route path="/state/:stateName/attractions" element={<AttractionsPage />} />
        </Routes>
      </motion.div>
    
    </>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <LoadingScreen onLoaded={() => setLoaded(true)} />}
      {loaded && (
        <Router>
          <MainContent />
        </Router>
      )}
  
    </>
  );
}
