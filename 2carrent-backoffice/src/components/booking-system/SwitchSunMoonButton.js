"use client";
import React from "react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function SwitchSunMoonButton({ width = 60, padding = 5 }) {
  const [isSun, setisSun] = useState(false);
  const height = width / 2 + padding;
  return (
    <motion.div
      animate
      className={" bg-gray flex cursor-pointer rounded-full"}
      style={{
        height: height,
        width: width,
        padding: padding,
      }}
      onClick={() => {
        setisSun(!isSun);
      }}
    >
      <motion.div
        animate={{ backgroundColor: isSun ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)" }}
        className="rounded-full shadow drop-shadow-md p-1 select-none"
        style={{
          height: "100%",
          width: height - padding * 2,
        }}
      >
        <img src="/icons/sun.png" className="h-full object-contain w-full" />
      </motion.div>
      <motion.div
        animate={{ backgroundColor: isSun ? "rgba(255,255,255,0)" : "rgba(255,255,255,1)" }}
        className="rounded-full shadow drop-shadow-md p-1 select-none"
        style={{
          height: "100%",
          width: height - padding * 2,
        }}
      >
        <img src="/icons/moon.png" className="h-full object-contain w-full" />
      </motion.div>
    </motion.div>
  );
}
