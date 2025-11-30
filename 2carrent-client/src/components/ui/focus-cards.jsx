"use client";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaChevronLeft, FaChevronRight, FaPhone } from "react-icons/fa";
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

  // Handle Line OA redirect
  const handleBookNow = (e) => {
    e.stopPropagation();
    const message = `สวัสดีครับ ผมสนใจจองรถ ${card.title} ครับ`;
    const lineOAUrl = `https://line.me/R/ti/p/@2carrent`; // แก้ไขเป็น Line OA ของคุณ
    window.open(`${lineOAUrl}?text=${encodeURIComponent(message)}`, '_blank');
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
          <button 
            onClick={handleBookNow}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
          >
            <FaPhone className="text-sm transform scale-x-[-1]" />
            จองผ่าน Line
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
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // Calculate max index (showing 3 cards at a time)
  const maxIndex = Math.max(0, cards.length - 3);

  // Auto slide functionality
  useEffect(() => {
    if (!isAutoPlay || cards.length <= 3) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex >= maxIndex ? 0 : prevIndex + 1
      );
    }, 4000); // เปลี่ยนทุก 4 วินาที

    return () => clearInterval(interval);
  }, [isAutoPlay, cards.length, maxIndex]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex >= maxIndex ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex <= 0 ? maxIndex : prevIndex - 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative max-w-5xl mx-auto">
      {/* Navigation Buttons - Only show if more than 3 cards */}
      {cards.length > 3 && (
        <>
          <button
            onClick={prevSlide}
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => setIsAutoPlay(true)}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110"
          >
            <FaChevronLeft className="text-gray-700 text-xl" />
          </button>
          
          <button
            onClick={nextSlide}
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => setIsAutoPlay(true)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110"
          >
            <FaChevronRight className="text-gray-700 text-xl" />
          </button>
        </>
      )}

      {/* Car Cards Container */}
      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 33.333}%)` }}
        >
          {cards.map((card, index) => (
            <div key={card.car_model_id || card.title} className="w-1/3 flex-shrink-0 px-5">
              <Card
                card={card}
                index={index}
                hovered={hovered}
                setHovered={setHovered}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Dots Indicator */}
      {cards.length > 3 && (
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: maxIndex + 1 }, (_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-orange-500 scale-125' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
} 