import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import {motion} from "framer-motion";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import { useNavigate } from "react-router-dom";

export default function EcoMaps() {
  const [position, setPosition] = useState(null);
  const navigate=useNavigate();

  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition([pos.coords.latitude, pos.coords.longitude]);
      },
      (err) => {
        console.error(err);
        alert("Failed to get your location.");
      }
    );
  }, []);

  return (
    <div className="h-screen w-full">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate(-1)}
          className="fixed top-20 left-6 bg-white/90 text-gray-800 px-4 py-2 rounded-full shadow-lg hover:bg-white"
          >
          ← Back
        </motion.button>
      {position ? (
        <MapContainer center={position} zoom={13} className="h-full w-full">
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="© OpenStreetMap contributors"
          />
          <Marker position={position}>
            <Popup>You are here 📍</Popup>
          </Marker>
        </MapContainer>
      ) : (
        <div className="flex justify-center items-center h-full">
          <p className="text-lg font-semibold text-gray-700">
            Getting your location...
          </p>
        </div>
      )}
    </div>
  );
}
