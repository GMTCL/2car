'use client'

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Rnd } from 'react-rnd'
import CalendarItem from './CalendarItem'

// ค่าคงที่
const ROW_HEIGHT = 60
const SLOTS_PER_DAY = 2 // 1 วัน = 2 ช่อง (ครึ่งวัน)

// แปลงจากวัน (inclusive) -> สล็อต (exclusive end)
function daysToSlots(ev, daysCount) {
  if (typeof ev.startSlot === 'number' && typeof ev.endSlot === 'number') {
    return { ...ev }
  }
  const startDay = Number(ev.startDay) || 1
  const endDay = Number(ev.endDay) || startDay
  const startSlot = (startDay - 1) * SLOTS_PER_DAY
  const endSlot = endDay * SLOTS_PER_DAY
  return { ...ev, startSlot, endSlot }
}

// ส่งคืนวันแบบคร่าว ๆ
function slotsToDays(ev) {
  const startDay = Math.floor(ev.startSlot / SLOTS_PER_DAY) + 1
  const endDay = Math.ceil(ev.endSlot / SLOTS_PER_DAY)
  return { startDay, endDay }
}

// ชนกันแบบ half-open interval บนสล็อต
function isOverlap(a, b) {
  return (
    a.carIndex === b.carIndex &&
    a.startSlot < b.endSlot &&
    a.endSlot > b.startSlot
  )
}

export default function CalendarGrid({
  CarArray = [],
  CalendarData = [],
  DateArray = [],
  onDataChange = () => {},
}) {
  const [events, setEvents] = useState([])
  const [dayWidth, setDayWidth] = useState(140)

  const totalSlots = useMemo(
    () => DateArray.length * SLOTS_PER_DAY,
    [DateArray.length]
  )
  const slotWidth = useMemo(() => dayWidth / SLOTS_PER_DAY, [dayWidth])

  // ซิงค์ props -> state
  useEffect(() => {
    const normalized = (CalendarData || []).map((ev) =>
      daysToSlots(ev, DateArray.length)
    )
    setEvents(normalized)
  }, [CalendarData, DateArray.length])

  // แจ้งผลกลับ
  useEffect(() => {
    if (!events) return
    const payload = events.map((ev) => {
      const { startDay, endDay } = slotsToDays(ev)
      return { ...ev, startDay, endDay }
    })
    onDataChange(payload)
  }, [events, onDataChange])

  // กันชน
  const checkCollision = useCallback(
    (target, all, excludeId) =>
      all.some((other) => other.id !== excludeId && isOverlap(target, other)),
    []
  )

  const clampSlot = useCallback(
    (s) => Math.max(0, Math.min(s, totalSlots)),
    [totalSlots]
  )

  const getSlotX = useCallback((slot) => slot * slotWidth, [slotWidth])

  // ลากอีเวนต์
  const handleDragStop = useCallback(
    (e, data, id, nowRow) => {
      setEvents((prev) => {
        const ev = prev.find((x) => x.id === id)
        if (!ev) return prev

        const col = Math.round(data.x / slotWidth)
        const row = Math.round(data.y / ROW_HEIGHT)

        let newStartSlot = clampSlot(col)
        let newEndSlot = clampSlot(newStartSlot + (ev.endSlot - ev.startSlot))
        const carIndex = nowRow + row

        if (carIndex < 0 || carIndex >= CarArray.length) {
          return prev
        }

        const updated = { ...ev, startSlot: newStartSlot, endSlot: newEndSlot, carIndex }

        if (checkCollision(updated, prev, id)) {
          return prev
        }

        return prev.map((x) => (x.id === id ? updated : x))
      })
    },
    [slotWidth, clampSlot, checkCollision, CarArray.length]
  )

  // ปรับขนาด
  const handleResizeStop = useCallback(
    (e, direction, ref, delta, position, id) => {
      setEvents((prev) => {
        const ev = prev.find((x) => x.id === id)
        if (!ev) return prev

        const newEndSlot = clampSlot(
          Math.round((position.x + ref.offsetWidth) / slotWidth)
        )

        if (newEndSlot <= ev.startSlot) {
          return prev
        }

        const updated = { ...ev, endSlot: newEndSlot }

        if (checkCollision(updated, prev, id)) {
          return prev
        }

        return prev.map((x) => (x.id === id ? updated : x))
      })
    },
    [slotWidth, clampSlot, checkCollision]
  )

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <div className="inline-block min-w-full">
        {/* Header */}
        <div className="flex border-b">
          <div className="w-32 flex-shrink-0 px-4 py-2 font-semibold text-sm">
            รถยนต์
          </div>
          <div className="flex flex-1">
            {DateArray.map((day, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 border-r px-2 py-2 text-center font-semibold text-sm"
                style={{ width: `${dayWidth}px` }}
              >
                <div className="text-xs text-gray-600">
                  {typeof day === 'object' ? day.date : day}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rows */}
        <div className="relative" style={{ height: `${CarArray.length * ROW_HEIGHT}px` }}>
          {CarArray.map((car, carIdx) => (
            <div
              key={carIdx}
              className="flex border-b"
              style={{ height: `${ROW_HEIGHT}px` }}
            >
              <div className="w-32 flex-shrink-0 px-4 py-2 text-sm border-r overflow-hidden">
                <div className="font-semibold truncate">{car.name}</div>
                <div className="text-xs text-gray-500">{car.licensePlate}</div>
              </div>

              <div className="flex-1 relative">
                {DateArray.map((day, dayIdx) => (
                  <div
                    key={dayIdx}
                    className="flex-shrink-0 border-r bg-gray-50 hover:bg-gray-100"
                    style={{ width: `${dayWidth}px`, height: `${ROW_HEIGHT}px` }}
                  />
                ))}

                {/* Events */}
                {events
                  .filter((ev) => ev.carIndex === carIdx)
                  .map((ev) => (
                    <Rnd
                      key={ev.id}
                      default={{
                        x: getSlotX(ev.startSlot),
                        y: carIdx * ROW_HEIGHT,
                        width: (ev.endSlot - ev.startSlot) * slotWidth,
                        height: ROW_HEIGHT - 4,
                      }}
                      onDragStop={(e, d) => handleDragStop(e, d, ev.id, 0)}
                      onResizeStop={(e, d, ref, delta, pos) =>
                        handleResizeStop(e, d, ref, delta, pos, ev.id)
                      }
                      disableDragging={false}
                      enableResizing={{ right: true }}
                      minWidth={slotWidth}
                      maxWidth={totalSlots * slotWidth}
                      bounds="parent"
                    >
                      <CalendarItem event={ev} />
                    </Rnd>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
