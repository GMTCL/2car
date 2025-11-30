'use client'

import React, { useState } from 'react'

export default function CalendarItem({ event }) {
  const [showMenu, setShowMenu] = useState(false)

  const colorPalette = [
    '#FA7976',
    '#33B679',
    '#57CAEB',
    '#B28CE1',
    '#757575',
    '#2F6D5A',
    '#FFD069',
    '#FED3B4',
    '#FF7DB1',
  ]

  return (
    <div
      className="my-0.5 mx-0.5 px-2 rounded-sm shadow z-50 flex flex-row gap-2 items-center overflow-hidden h-full"
      style={{
        backgroundColor: event.color || '#FA7976',
        width: '99%',
      }}
    >
      {event.img && (
        <img src={event.img} className="w-8 h-8 rounded-full select-none flex-shrink-0" alt="booking" />
      )}
      <div className="flex-1 text-white font-semibold text-xs overflow-hidden text-ellipsis whitespace-nowrap">
        {event.name || event.booking_code}
      </div>
      <div className="relative">
        {showMenu ? (
          <img
            src="/icons/close.png"
            className="w-6 h-6 object-contain cursor-pointer active:opacity-70 flex-shrink-0"
            onClick={() => setShowMenu(false)}
            alt="close"
          />
        ) : (
          <img
            src="/icons/menu-dots.png"
            className="w-6 h-6 object-contain cursor-pointer active:opacity-70 flex-shrink-0"
            onClick={() => setShowMenu(true)}
            alt="menu"
          />
        )}
      </div>
      {showMenu && (
        <div className="absolute -bottom-8 right-0 z-10 bg-white p-2 rounded-sm shadow flex flex-row gap-1">
          {colorPalette.map((color, index) => (
            <div
              key={index}
              className="rounded w-5 h-5 cursor-pointer hover:opacity-80"
              style={{ backgroundColor: color }}
              title={`Color ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
