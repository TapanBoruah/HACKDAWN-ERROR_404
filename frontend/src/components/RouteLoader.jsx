import React from "react";
import {motion} from "framer-motion";
import {FaPlane} from "react-icons/fa";

const AirplaneLoader=()=>{
    return(
        <div className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden z-999">
            <motion.div
                initial={{x:"-120vw",y:0,rotate:-10}}
                animate={{x:"120vw",rotate:10}}
                transition={{
                    duration:3,
                    ease:"easeInOut",
                }}
                className="text-white text-7xl"
            >
                <FaPlane className="text-blue-400 drop-shadow-[0_0_12px_#60a5fa]" />
            </motion.div>
        </div>
    )
}

export default AirplaneLoader;