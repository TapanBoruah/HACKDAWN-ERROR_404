import React, { useMemo } from "react";

export default function StarsBackground({ count = 150 }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.6 + 0.4,
      })),
    [count]
  );

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-20 pointer-events-none bg-[#020617]">
      {stars.map((star, i) => (
        <div
          key={i}
          className="absolute bg-white rounded-full"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            top: `${star.top}%`,
            left: `${star.left}%`,
            opacity: star.opacity,
            filter: "blur(0.5px)",
          }}
        />
      ))}
    </div>
  );
}
