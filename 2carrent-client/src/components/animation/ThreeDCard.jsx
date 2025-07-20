import React, { useRef } from 'react';

export function CardContainer({ children, className = '' }) {
  return (
    <div className={`relative perspective-1000 ${className}`}>{children}</div>
  );
}

export function CardBody({ children, className = '', ...props }) {
  const ref = useRef(null);

  // 3D tilt effect
  const handleMouseMove = (e) => {
    const card = ref.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * -10;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };
  const handleMouseLeave = () => {
    const card = ref.current;
    if (card) card.style.transform = '';
  };

  return (
    <div
      ref={ref}
      className={`transition-transform duration-300 will-change-transform ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardItem({ children, className = '', translateZ = 0, as = 'div', ...props }) {
  return React.createElement(
    as,
    {
      className,
      style: { transform: `translateZ(${translateZ}px)` },
      ...props
    },
    children
  );
} 