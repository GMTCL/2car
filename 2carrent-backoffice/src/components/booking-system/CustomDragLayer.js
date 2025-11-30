"use client";
import { useDragLayer } from "react-dnd";

export default function CustomDragLayer() {
  const { itemType, item, isDragging, currentOffset } = useDragLayer(
    (monitor) => ({
      item: monitor.getItem(),
      itemType: monitor.getItemType(),
      isDragging: monitor.isDragging(),
      currentOffset: monitor.getSourceClientOffset(),
    })
  );

  if (!isDragging) {
    return null; // Don't render if not dragging
  }

  // Render your custom drag preview component here
  return itemType == "car" ? (
    <div
      className="bg-white w-[300px] rounded-md border-2 border-primary drop-shadow-md px-2.5 py-[5px]"
      style={{
        position: "fixed",
        pointerEvents: "none", // Important for drop targets to work
        left: currentOffset?.x,
        top: currentOffset?.y,
        zIndex: 100,
      }}
    >
      {/* Your custom drag preview content, e.g., a representation of 'item' */}
      {item?.name}
    </div>
  ) : null;
}
