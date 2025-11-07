import React, { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Icon } from "leaflet";
import { motion } from "framer-motion";
import "leaflet/dist/leaflet.css";

const dustbinIcon = new Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/679/679922.png",
  iconSize: [35, 35],
});


function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const km = R * c;
  return km < 1 ? `${(km * 1000).toFixed(0)} m` : `${km.toFixed(2)} km`;
}

export default function DustbinWidget() {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState(null);
  const [dustbins, setDustbins] = useState([]);
  const [width, setWidth] = useState(400); // initial width (px)
  const [isResizing, setIsResizing] = useState(false);
  const sidebarRef = useRef(null);


  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setPosition([latitude, longitude]);
        fetchNearbyDustbins(latitude, longitude);
      },
      (err) => console.error("Location access denied:", err)
    );
  }, []);


  const fetchNearbyDustbins = (lat, lon) => {
    setDustbins([
      { id: 1, lat: lat + 0.002, lon: lon + 0.001, name: "Park Dustbin" },
      { id: 2, lat: lat - 0.001, lon: lon + 0.0015, name: "Market Dustbin" },
      { id: 3, lat: lat + 0.0025, lon: lon - 0.002, name: "Bus Stop Dustbin" },
    ]);
  };

  
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing) return;
      const newWidth = window.innerWidth - e.clientX;
      if (newWidth > 250 && newWidth < window.innerWidth - 50) setWidth(newWidth);
    };
    const stopResize = () => setIsResizing(false);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", stopResize);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", stopResize);
    };
  }, [isResizing]);

  return (
    <>
    
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed bottom-30 right-6 bg-green-600 hover:bg-green-700 text-white rounded-full p-4 shadow-lg z-1000"
        whileHover={{ scale: 1.1 }}
      >
        🗑️
      </motion.button>

      
      {open && (
        <motion.div
          ref={sidebarRef}
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", stiffness: 80 }}
          style={{ width: `${width}px` }}
          className="fixed top-0 right-0 h-full bg-white shadow-2xl z-1001 p-4 flex flex-col"
        >
      
          <div
            onMouseDown={() => setIsResizing(true)}
            className="absolute left-0 top-0 w-2 h-full cursor-ew-resize bg-green-200 hover:bg-green-300 rounded-l-lg"
            title="Drag to resize"
          ></div>

       
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-xl font-bold text-green-700">Nearby Dustbins</h2>
            <button
              onClick={() => setOpen(false)}
              className="text-red-500 text-lg font-bold"
            >
              ✕
            </button>
          </div>

 
          {position ? (
            <MapContainer
              center={position}
              zoom={15}
              style={{ height: "85%", width: "100%", borderRadius: "10px" }}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={position}>
                <Popup>📍 You are here</Popup>
              </Marker>
              {dustbins.map((bin) => {
                const distance = calculateDistance(
                  position[0],
                  position[1],
                  bin.lat,
                  bin.lon
                );
                return (
                  <Marker
                    key={bin.id}
                    position={[bin.lat, bin.lon]}
                    icon={dustbinIcon}
                  >
                    <Popup>
                      <b>{bin.name}</b>
                      <br />📏 {distance} away
                    </Popup>
                  </Marker>
                );
              })}
            </MapContainer>
          ) : (
            <p className="text-gray-600 text-center mt-10">
              Fetching location...
            </p>
          )}
        </motion.div>
      )}
    </>
  );
}
