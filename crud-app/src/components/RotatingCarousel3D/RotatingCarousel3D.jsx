import React, { useState } from "react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
const images = [
  "https://www.gurucool.life/_next/image?url=https%3A%2F%2Fdrive.gurucool.life%2Fguru-wallpaper%2FHDNataraja(Dancing%2520Shiva)Wallpaper.png&w=3840&q=75",
  "https://cdn.pixabay.com/photo/2024/07/09/03/48/shiva-poster-8882316_960_720.jpg",
  "https://i.pinimg.com/236x/1e/92/6a/1e926a082dd89d0dd6d53560d457d46a.jpg",
  "https://cdn.pixabay.com/photo/2024/07/11/15/48/ai-generated-8888607_640.jpg",
  "https://e0.pxfuel.com/wallpapers/469/987/desktop-wallpaper-nataraji-shiva-art-visionary-art-psychadelic-art-psychedelic-shiva.jpg",
];

const RotatingCarousel3D = () => {
  const total = images.length;

  // Controls for Framer Motion
  const controls = useAnimation();

  // Start continuous spin
  React.useEffect(() => {
    controls.start({
      rotateY: [0, 360], // full rotation
      transition: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 20, // adjust speed (seconds per full rotation)
        ease: "linear",
      },
    });
  }, [controls]);

  return (
    <div
      className="relative w-100 h-100 mx-auto mt-10"
      style={{ perspective: "1000px" }}
    >
      <motion.div
        className="w-full h-full relative"
        style={{ transformStyle: "preserve-3d" }}
        animate={controls}
      >
        {images.map((img, i) => {
          const angle = (360 / total) * i;
          return (
            <div
              key={i}
              className="absolute w-full h-full flex justify-center items-center"
              style={{
                transform: `rotateY(${angle}deg) translateZ(180px)`,
                backfaceVisibility: "hidden",
              }}
            >
              <img
                src={img}
                alt={`img-${i}`}
                className="w-60 h-60 object-cover rounded-full shadow-lg"
              />
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default RotatingCarousel3D;
