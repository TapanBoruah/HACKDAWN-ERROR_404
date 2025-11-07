import React, { useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { motion } from "framer-motion";
import { useAnimation } from "framer-motion";

function MoonModel() {
  const { scene } = useGLTF("/moon.glb");
  return <primitive object={scene} scale={1.5} />;
}

export default function Moon() {
  const controls = useAnimation();

  useEffect(() => {
    controls.start({
      x: ["-40vw", "0vw", "40vw"], 
      y: ["20vh", "-26vh", "20vh"],
      scale:[0.8,0.9,1],
      rotate:[0,10,-10,0],
      transition: { duration: 4, ease: "easeInOut" },
    });
  }, [controls]);

  return (
    <motion.div
    animate={controls}
    initial={{x:0,y:200,opacity:1}}
    className="absolute z-20"
    style={{
        filter:"drop-shadow(0 0 20px rgba(180,180,255,0.8))"
    }}
    >
        <Canvas camera={{position:[0,0,5]}}>
            <ambientLight intensity={0.6}/>
            <directionalLight position={[3,2,3]}/>
            <OrbitControls enableZoom={false} enablePan={false} enableRotate={true} />
            <MoonModel/>
        </Canvas>

    </motion.div>
  );
}
