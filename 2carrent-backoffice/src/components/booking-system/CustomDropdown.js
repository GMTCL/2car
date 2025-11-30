"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

export default function CustomDropdown({
  placeholder = "text",
  onClick = () => {},
  textColor = "white",
  bgColor = "var(--primary)",
  borderColor = "var(--primary)",
  borderRadius = 4,
  borderWidth = 2,
  width,
  fontWeight = "400",
  fontSize = 12,
  fontFamily = "var(--font-notosans-thai)",
  leftIconPath,
  leftIconSize = 20,
  rightIconPath,
  rightIconSize = 20,
  paddingVertical = 10,
  paddingHorizaltal = 10,
  data = [],
  value,
  onValueChange = () => {},
}) {
  const [showDropdown, setshowDropdown] = useState(false);
  return (
    <motion.div
      className="relative"
      style={{
        width: width,
      }}
    >
      <div
        style={{
          fontFamily: fontFamily,
          fontWeight: fontWeight,
          fontSize: fontSize,
          color: textColor,
          backgroundColor: bgColor,
          borderWidth: borderWidth,
          borderColor: borderColor,
          borderStyle: "solid",
          borderRadius: borderRadius,
          paddingTop: paddingVertical,
          paddingBottom: paddingVertical,
          paddingLeft: paddingHorizaltal,
          paddingRight: paddingHorizaltal,
        }}
        onClick={() => {
          setshowDropdown(!showDropdown);
        }}
        className={`flex flex-row gap-[10px] w-full items-center cursor-pointer active:opacity-50 select-none`}
      >
        {leftIconPath ? (
          <img
            alt="Icon"
            src={leftIconPath}
            style={{
              width: leftIconSize,
              height: leftIconSize,
            }}
            className="object-contain"
          />
        ) : null}
        <p className="text-center flex-1">{value?.title ?? placeholder}</p>
        <img
          alt="Icon"
          src={"/icons/arrow-down.png"}
          style={{
            width: rightIconSize,
            height: rightIconSize,
          }}
          className="object-contain"
        />
      </div>
      {/* {showDropdown? */}
      <motion.div
        animate={{
          display: showDropdown ? "flex" : "none",
          opacity: showDropdown ? 1 : 0,
        }}
        className="bg-white  absolute z-1000 top-9 shadow right-0 flex-col gap-0.5 w-full"
        style={{
          borderRadius: borderRadius,
          fontSize:fontSize
        }}
      >
        {data.map((item, index) => {
          return (
            <div
              key={index}
              className="hover:bg-primary hover:text-white duration-75 ease-in-out p-1 cursor-pointer select-none"
              onClick={() => {
                setshowDropdown(false);
                onValueChange(item);
              }}
            >
              {item.title}
            </div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
