import React,{ useState } from "react";
import { motion } from "framer-motion";
import {useNavigate} from "react-router-dom";

const states = [
    { name: "Assam", img: "/assam.jpg" ,route: "/states/assam"},
    { name: "Arunachal Pradesh", img: "/arunachal.jpeg",route: "/states/arunachal"},
    { name: "Meghalaya", img: "meghalaya.jpg", route: "/states/meghalaya"},
    { name: "Nagaland", img: "nagaland.jpg", route: "/states/nagaland"},
    { name: "Manipur", img: "manipur.jpeg", route: "/states/manipur"},
    { name: "Tripura", img: "tripura.jpeg", route: "/states/tripura"},
    { name: "Mizoram", img: "mizoram.avif", route: "/states/mizoram"},
    { name: "Sikkim", img: "sikkim.jpg", route: "/states/sikkim" },
];

export default function StatesTabs() {
  const [active, setActive] = useState(states[0]);
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(active.route);
  };

  return (
    <section id="states" className="relative min-h-screen flex flex-col items-center justify-center text-white">
      <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/60"/>
      <h2 className="relative text-4xl font-bold mb-8">Discover the States</h2>

      <motion.div layout className="relative flex gap-4 overflow-x-auto px-4 py-2">
        {states.map((state) => (
          <motion.button
            key={state.name}
            whileHover={{ scale: 1.1 }}
            className={`px-4 py-2 rounded-full border ${
              active.name === state.name ? "bg-linear-to-bl from-green-400 to-gray-800 text-white" : "bg-white/20"
            }`}
            onClick={() => setActive(state)}
          >
            {state.name}
          </motion.button>
        ))}
      </motion.div>

      <motion.div
        key={active.name}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mt-10 relative"
      >
        <img
          src={active.img}
          alt={active.name}
          className="w-[600px] h-[400px] object-cover rounded-2xl shadow-xl"
        />
        <div className="flex justify-between">
          <p className="mt-4 text-xl font-semibold">{active.name}</p>
          <motion.button 
            onClick={handleNavigate}
            className="mt-4 p-2 rounded-xl bg-green-600 text-md text-white font-semibold shadow-lg hover:bg-green-700">
             Make Trip
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}