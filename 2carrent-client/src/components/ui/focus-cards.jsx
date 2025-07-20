"use client";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "../../utils/cn";

export const Card = React.memo(({
  card,
  index,
  hovered,
  setHovered
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/cars/${card.car_model_id || index}`);
  };

  // Special styling for Toyota Fortuner (index 1)
  const isToyotaFortuner = index === 1;
  const imageStyle = isToyotaFortuner 
    ? { objectPosition: 'center', objectFit: 'cover', transform: 'scale(1.0)' }
    : { objectPosition: 'center' };

  return (
    <div
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      onClick={handleClick}
      className={cn(
        "rounded-lg relative bg-gray-100 dark:bg-neutral-900 overflow-hidden h-60 md:h-96 w-full transition-all duration-300 ease-out cursor-pointer",
        hovered !== null && hovered !== index && "blur-sm scale-[0.98]"
      )}>
      <img 
        src={card.src} 
        alt={card.title} 
        className="object-cover absolute inset-0 w-full h-full" 
        style={imageStyle}
      />
      <div
        className={cn(
          "absolute inset-0 bg-black/50 flex flex-col justify-end py-8 px-4 transition-opacity duration-300",
          hovered === index ? "opacity-100" : "opacity-0"
        )}>
        <div className="text-xl md:text-2xl font-medium bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200 mb-4">
          {card.title}
        </div>
        <div className="flex items-center justify-between">
          <div className="text-white text-lg font-semibold">
            ฿{card.price}/วัน
          </div>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
            จองทันที
          </button>
        </div>
      </div>
    </div>
  );
});

Card.displayName = "Card";

export function FocusCards({
  cards
}) {
  const [hovered, setHovered] = useState(null);

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto md:px-8 w-full">
      {cards.map((card, index) => (
        <Card
          key={card.title}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered} />
      ))}
    </div>
  );
} 