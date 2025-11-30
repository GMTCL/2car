"use client";
import React from "react";
import { useDrag } from "react-dnd";

export default function CarAvailableListItem({
  isSelect = false,
  CarItem,
  onDropItem = () => {},
}) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "car",
    item: CarItem,
    end: (item, monitor) => {
      const dropResult = monitor.getDropResult();
      if (item && dropResult) {
        onDropItem(CarItem);
        // alert(`You dropped ${item.name} into ${dropResult.name}!`);
      }
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
      handlerId: monitor.getHandlerId(),
    }),
  }));
  const bgColor = isDragging ? "rgba(228, 106, 26, 0.2)" : "white";

  return (
    <div
      ref={drag}
      style={{
        backgroundColor: isSelect ? "rgba(228, 106, 26, 0.2)" : bgColor,
      }}
      data-testid={`car`}
      className="flex flex-row items-center gap-1.5 px-2.5 py-[5px] select-none cursor-pointer"
      onClick={() => {
        onDropItem(CarItem);
      }}
    >
      <img src="/icons/camera.png" className="w-5 object-contain" />
      <div className="flex-1 font-semibold text-xl">{CarItem?.name}</div>
      <div className="border-primary text-xs text-primary border rounded-sm px-1">
        A
      </div>
      <div className="border-primary text-xs text-primary border rounded-sm px-3">
        2021-2023
      </div>
    </div>
  );
}
