import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { motion } from "framer-motion";
import React,{ useEffect, useState } from "react";
import RainCanvas from "./RainCanvas.jsx";
import StarsBackground from "./StarsBackground.jsx";
import Moon from "./Moon.jsx";
import { Suspense } from "react";

function JaapiModel() {
  const { scene } = useGLTF("/japi_jaapi.glb"); 
  return <primitive object={scene} scale={2} />;
}

export default function LoadingScreen({ onLoaded }) {
  const [progress, setProgress] = useState(0);
  const [showRain, setShowRain] = useState(true);
  const [showMoon, setShowMoon] = useState(false);

  useEffect(() => {
  const timer = setInterval(() => {
    setProgress((p) => {
      if (p < 100) return p + 1;
      clearInterval(timer);
      return 100;
    });
  }, 39);

  const moonTimer = setTimeout(() => setShowMoon(true), 500);
  return () => {
    clearInterval(timer);
    clearTimeout(moonTimer);
    }
  }, []);

  useEffect(() => {
  if (progress === 100) {
    const loadTimer = setTimeout(onLoaded, 100);
    return () => clearTimeout(loadTimer);
  }
  }, [progress, onLoaded]);

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-linear-to-t from-[#020024] via-[#050566] to-[#022d8a] bg-no-repeat bg-cover"
  
      initial={{ opacity: 1 }}
      animate={{ opacity: progress === 100 ? 0 : 1 }}
      transition={{ duration: 1 }}
    >
    <StarsBackground count={180} />
    <div>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[0, 2, 3]} />
        <OrbitControls enableZoom={false} enablePan={false} />
        <group rotation={[Math.PI / 2, progress / 20, 0]}>
        <Suspense fallback={null}>
          <JaapiModel />
        </Suspense>
        </group>
      </Canvas>
    </div>
      <p className="text-lg font-semibold mt-6 text-gray-700">{progress}% Loading...</p>
      {showRain && <RainCanvas />}
      {showMoon && <Moon/>}
    </motion.div>
  );
}
