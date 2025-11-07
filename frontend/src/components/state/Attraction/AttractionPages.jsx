import React, { useState } from "react";
import { useNavigate,useParams } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { stateDetails } from "../StateData.jsx";
import { motion } from "framer-motion";

const AttractionsPage = () => {
  const [selectedAttraction, setSelectedAttraction] = useState(null);
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const { stateName } = useParams();
   const details = stateDetails[stateName?.toLowerCase()];

  if (!details) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>⚠️ Attractions not found for "{stateName}"</h2>
      </div>
    );
  }

  const navigate=useNavigate();

  const fetchNearbyHotels = async (lat, lon) => {
    try {
      const res = await fetch(  
        `https://api.geoapify.com/v2/places?categories=accommodation.hotel&filter=circle:${lon},${lat},50000&bias=proximity:${lon},${lat}&limit=10&apiKey=6522b929778849aca94234fa5c13ede9`
      );

      const data = await res.json();

      const hotelImages = [
        "https://images.unsplash.com/photo-1551776235-dde6d4829808?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1560347876-aeef00ee58a1?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1501117716987-c8e1ecb210d5?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1576671081837-49000212a21d?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1600585153934-3d31d6a87a1a?auto=format&fit=crop&w=800&q=80",
      ];

      if (data?.features?.length) {
        setHotels(
          data.features.map((h, index) => ({
            name: h.properties.name || "Unnamed Hotel",
            address: h.properties.address_line1 || "Address not available",
            distance: h.properties.distance
              ? (h.properties.distance / 1000).toFixed(1) + " km"
              : "Distance N/A",
            image: hotelImages[index % hotelImages.length],
            price: "₹" + (Math.floor(Math.random() * 2000) + 1500),
            rating: (Math.random() * (5 - 3.5) + 3.5).toFixed(1),
          }))
        );
      } else {
        setHotels([]);
      }
    } catch (err) {
      console.error("Hotel fetch error:", err);
      setHotels([]);
    }
  };

  const handleAttractionClick = (attraction) => {
    setSelectedAttraction(attraction);
    setActiveTab("overview");
    fetchNearbyHotels(attraction.lat, attraction.lon);
  };

  const assam = stateDetails.assam;

  const locationIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
    iconSize: [30, 30],
  });

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8 text-center text-blue-700">
        {details.name} Attractions
      </h1>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 bg-white/90 text-gray-800 px-4 py-2 rounded-full shadow-lg hover:bg-white"
          >
          ← Back
        </motion.button>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {details.attractions.map((a, i) => (
          <div
            key={i}
            onClick={() => handleAttractionClick(a)}
            className="cursor-pointer bg-white rounded-2xl shadow-lg hover:shadow-xl transition overflow-hidden"
          >
            <img
              src={a.image}
              alt={a.name}
              className="w-full h-52 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold">{a.name}</h3>
              <p className="text-gray-600 text-sm mt-2">{a.desc}</p>
              <p className="text-blue-500 mt-2 text-sm">{a.event}</p>
            </div>
          </div>
        ))}
      </div>

     
      {selectedAttraction && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50"
          onClick={() => setSelectedAttraction(null)}
        >
          <div
            className="bg-white w-11/12 md:w-4/5 lg:w-3/5 rounded-2xl overflow-y-auto max-h-[90vh] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-3 right-4 text-3xl font-bold text-gray-700"
              onClick={() => setSelectedAttraction(null)}
            >
              ×
            </button>

            <img
              src={selectedAttraction.image}
              alt={selectedAttraction.name}
              className="rounded-t-2xl w-full h-64 object-cover"
            />

          
            <div className="border-b border-gray-200 flex justify-center mt-4 sticky top-0 bg-white z-10">
              {["overview", "reach", "map", "hotels"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 font-semibold capitalize transition ${
                    activeTab === tab
                      ? "text-blue-600 border-b-2 border-blue-600"
                      : "text-gray-500 hover:text-blue-600"
                  }`}
                >
                  {tab === "reach"
                    ? "How to Reach"
                    : tab === "map"
                    ? "Map"
                    : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

          
            <div className="p-6">
          
              {activeTab === "overview" && (
                <>
                  <h2 className="text-2xl font-bold mb-2">
                    {selectedAttraction.name}
                  </h2>
                  <p className="text-gray-600 mb-3">{selectedAttraction.desc}</p>
                  <p className="text-blue-600 mb-4">{selectedAttraction.event}</p>
                </>
              )}

        
              {activeTab === "reach" && (
                <>
                  <h3 className="text-xl font-semibold mb-2">🗺️ How to Reach</h3>
                  <p className="text-gray-700 mb-3">
                    You can reach here from the nearest city by road or train.
                  </p>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${selectedAttraction.lat},${selectedAttraction.lon}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    🚗 View Route in Google Maps
                  </a>
                </>
              )}

         
              {activeTab === "map" && (
                <div className="h-64 rounded-xl overflow-hidden mb-6">
                  <MapContainer
                    center={[selectedAttraction.lat, selectedAttraction.lon]}
                    zoom={13}
                    scrollWheelZoom={false}
                    className="h-full w-full"
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/">OSM</a>'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Marker
                      position={[selectedAttraction.lat, selectedAttraction.lon]}
                      icon={locationIcon}
                    >
                      <Popup>{selectedAttraction.name}</Popup>
                    </Marker>
                  </MapContainer>
                </div>
              )}

              {activeTab === "hotels" && (
                <>
                  <h3 className="text-xl font-semibold mt-6 mb-3">
                    Nearby Hotels
                  </h3>
                  {hotels.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {hotels.map((hotel, idx) => (
                        <div
                          key={idx}
                          onClick={() => setSelectedHotel(hotel)}
                          className="cursor-pointer bg-gray-50 p-3 rounded-xl shadow hover:shadow-lg transition"
                        >
                          <img
                            src={hotel.image}
                            alt={hotel.name}
                            className="w-full h-40 object-cover rounded-lg"
                          />
                          <h4 className="mt-2 text-lg font-semibold">
                            {hotel.name}
                          </h4>
                          <p className="text-gray-500 text-sm">
                            {hotel.distance}
                          </p>
                          <p className="text-blue-600 font-bold">
                            {hotel.price}
                          </p>
                          <p className="text-yellow-500">⭐ {hotel.rating}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">No hotels found nearby.</p>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

     
      {selectedHotel && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setSelectedHotel(null)}
        >
          <div
            className="bg-white w-11/12 md:w-3/5 lg:w-2/5 rounded-2xl p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-3 right-4 text-3xl font-bold text-gray-700"
              onClick={() => setSelectedHotel(null)}
            >
              ×
            </button>
            <img
              src={selectedHotel.image}
              alt={selectedHotel.name}
              className="rounded-xl w-full h-56 object-cover"
            />
            <h2 className="text-2xl font-bold mt-4">{selectedHotel.name}</h2>
            <p className="text-gray-600">{selectedHotel.address}</p>
            <p className="text-gray-500 mt-2">
              Distance: {selectedHotel.distance}
            </p>
            <p className="text-blue-600 text-lg font-semibold mt-2">
              {selectedHotel.price}
            </p>
            <p className="text-yellow-500 text-lg">⭐ {selectedHotel.rating}</p>
            <a
              href={`https://www.google.com/search?q=${selectedHotel.name}+hotel+Assam`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              View More Details
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttractionsPage;
