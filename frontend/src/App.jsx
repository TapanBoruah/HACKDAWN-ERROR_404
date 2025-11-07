import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import LoadingScreen from "./components/Loading.jsx";
import Header from "./components/Header.jsx";
import StatesTabs from "./components/state/StatesTabs.jsx";
import About from "./components/About.jsx";
import RainCanvas from "./components/RainCanvas.jsx";
import AirplaneLoader from "./components/RouteLoader.jsx";
import Login from "./auth/Login.jsx";
import Register from "./auth/Register.jsx";
import StateDetailsPage from "./components/state/StateDetails.jsx";
import { stateDetails } from "./components/state/StateData.jsx";
import AttractionsPage from "./components/state/Attraction/AttractionPages.jsx";
import DustbinWidget from "./components/DustbinWidget.jsx";
import Chat from "./components/Chat.jsx";
import EcoMaps from "./components/MapView.jsx";
import GlobalBg from "./components/GlobalBg.jsx";
import Hero from "./components/Hero.jsx";

function MainContent() {
  const navigate=useNavigate();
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
      {isRouteLoading && <AirplaneLoader key="loader" />}
      {!isRouteLoading && (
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
                <StatesTabs />
              </>
            }
            />
          <Route path="/maps" element={<EcoMaps />} />
          <Route path="/login" element={<Login/>} /> 
          <Route path="register" element={<Register/>} />
          <Route path="/states/assam" element={<StateDetailsPage details={stateDetails.assam} />} />
          <Route path="/states/arunachal" element={<StateDetailsPage details={stateDetails.arunachal} />} />
          <Route path="/states/nagaland" element={<StateDetailsPage details={stateDetails.nagaland} />} />
          <Route path="/states/manipur" element={<StateDetailsPage details={stateDetails.manipur} />} />
          <Route path="/state/:stateName/attractions" element={<AttractionsPage />} />

        </Routes>
      </motion.div>
    )}
    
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
          <DustbinWidget/>
          <Chat/>
        </Router>
      )}
    </>
  );
}
