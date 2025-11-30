"use client";
import React, { useState } from "react";
import { Rnd } from "react-rnd";

export default function CalendarItem({
  width,
  dragGrid,
  resizeGrid,
  item,
  positionX,
  positionY,
  onDragStop = () => {},
  onResizeStop = () => {},
  onChangeColor = () =>{}
}) {
  const [showColor, setshowColor] = useState(false);
  const [data, setdata] = useState({ ...item });
  const colorPalette = [
    "#FA7976",
    "#33B679",
    "#57CAEB",
    "#B28CE1",
    "#757575",
    "#2F6D5A",
    "#FFD069",
    "#FED3B4",
    "#FF7DB1",
  ];

  return (
    <Rnd
      size={{
        width: width,
      }}
      dragGrid={dragGrid}
      resizeGrid={resizeGrid}
      disableDragging={false}
      enableResizing={{
        top: false,
        bottom: false,
        left: true,
        right: true,
      }}
      position={{
        x: positionX,
        y: positionY,
      }} // Y-position ใน Rnd จะเป็น 0 เสมอ ถ้า Rnd อยู่ใน Grid
      onDragStop={onDragStop}
      onResizeStop={onResizeStop}
      className="top-0 left-0 min-w-[140px]"
      style={{
        position: "absolute",
      }}
    >
      <div
        className="my-0.5 mx-[0.5%] px-[5px] rounded-sm shadow z-50 flex flex-row gap-2.5 items-center overflow-hidden"
        style={{
          backgroundColor: item.color,
          width: "99%",
          height: 55,
        }}
      >
        <img src={data.img} className="w-10 rounded-full select-none" />
        <div className="flex-1 text-white font-semibold text-base overflow-hidden text-ellipsis">
          {data.name}
        </div>
        {showColor ? (
          <img
            src="/icons/close.png"
            className="w-10 object-contain cursor-pointer active:opacity-70"
            onClick={() => {
              setshowColor(false);
            }}
          />
        ) : (
          <img
            src="/icons/menu-dots.png"
            className="w-10 object-contain cursor-pointer active:opacity-70"
            onClick={() => {
              setshowColor(true);
            }}
          />
        )}
      </div>
      {showColor ? (
        <div className="absolute -bottom-[25px] z-10 right-0 h-[30px] bg-background-color-box p-[5px] rounded-sm shadow flex flex-row gap-2.5">
          {colorPalette.map((color, index) => {
            return (
              <div
                key={index}
                className="rounded-xs h-[20px] w-[20px] cursor-pointer"
                onClick={() => {
                  // let tempData = { ...data };
                  // tempData.color = color;
                  onChangeColor(color)
                  // setdata(tempData);
                  setshowColor(false);
                }}
                style={{
                  backgroundColor: color,
                }}
              />
            );
          })}
        </div>
      ) : null}
    </Rnd>
  );
}
