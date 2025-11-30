"use client";
import React from "react";
import { useDrag } from "react-dnd";

export default function CarScheduleListItem({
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
      className="flex flex-col lg:flex-row gap-2 p-3 items-start lg:items-center select-none cursor-pointer"
      onClick={() => {
        onDropItem(CarItem);
      }}
    >
      <img src="/icons/camera.png" className="w-6 h-6 object-contain" />
      <div className="flex-1">
        <div className="font-semibold text-sm">{CarItem?.name}</div>
        <div className="flex items-center gap-2 mt-2">
          <div className="border-primary text-xs text-primary border rounded-sm px-1">A</div>
          <div className="border-primary text-xs text-primary border rounded-sm px-3">{CarItem?.years || '2021-2023'}</div>
        </div>
      </div>
    </div>
  );
}
