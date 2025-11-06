import React from 'react';
import {motion,useScroll,useTransform} from "framer-motion";

export default function GlobalBg() {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 1000], [0, -50]);
    return (
        <>
            <img src="/bg.jpg" alt="fixedbg"
            className="fixed top-0 left-0 w-full h-full object-cover -z-20"
            />
            <motion.div
            className="fixed inset-0 top-0 left-0 w-full h-full -z-10 object-cover"
            style={{
                y,
                backgroundImage:"url(/bg.jpg)",
                backgroundSize:"cover",
                backgroundPosition:"center",
                backgroundRepeat:"no-repeat",
            }}
            initial={{ scale: 1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
            >
            </motion.div>
      
        </>
  )
}
