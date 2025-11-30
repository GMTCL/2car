"use client";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Rnd } from "react-rnd";
import CalendarItem from "./CalendarItem";

// ค่าคงที่
const ROW_HEIGHT = 60;
const SLOTS_PER_DAY = 2; // 1 วัน = 2 ช่อง (ครึ่งวัน)

// แปลงจากวัน (inclusive) -> สล็อต (exclusive end)
function daysToSlots(ev, daysCount) {
  // ถ้าเดิมมี startSlot/endSlot อยู่แล้ว ให้ใช้เลย
  if (typeof ev.startSlot === "number" && typeof ev.endSlot === "number") {
    return { ...ev };
  }
  const startDay = Number(ev.startDay) || 1; // 1-based
  const endDay = Number(ev.endDay) || startDay;
  const startSlot = (startDay - 1) * SLOTS_PER_DAY; // วันที่ 1 เริ่มที่สล็อต 0
  const endSlot = endDay * SLOTS_PER_DAY;          // จบปลายวัน = exclusive end
  return { ...ev, startSlot, endSlot };
}

// ส่งคืนวันแบบคร่าว ๆ (เพื่อความเข้ากันได้เดิม)
// หมายเหตุ: ถ้าเป็นครึ่งวัน วันจะปัดเป็นคร่าว ๆ เท่านั้น
function slotsToDays(ev) {
  const startDay = Math.floor(ev.startSlot / SLOTS_PER_DAY) + 1;
  const endDay = Math.ceil(ev.endSlot / SLOTS_PER_DAY); // inclusive เท่าที่ทำได้
  return { startDay, endDay };
}

// ชนกันแบบ half-open interval บนสล็อต
function isOverlap(a, b) {
  return (
    a.carIndex === b.carIndex &&
    a.startSlot < b.endSlot &&
    a.endSlot > b.startSlot
  );
}

export default function CalendarGridTest({
  CarArray = [],
  CalendarData = [],
  DateArray = [],
  onDataChange = () => {},
}) {
  const [events, setEvents] = useState([]);
  const [dayWidth, setDayWidth] = useState(140);

  const totalSlots = useMemo(
    () => DateArray.length * SLOTS_PER_DAY,
    [DateArray.length]
  );
  const slotWidth = useMemo(() => dayWidth / SLOTS_PER_DAY, [dayWidth]);

  // ซิงค์ props -> state (แปลงเป็นสล็อตเสมอ)
  useEffect(() => {
    const normalized = (CalendarData || []).map((ev) =>
      daysToSlots(ev, DateArray.length)
    );
    setEvents(normalized);
  }, [CalendarData, DateArray.length]);

  // แจ้งผลกลับ (แนบทั้งวัน+สล็อต เพื่อความยืดหยุ่น)
  useEffect(() => {
    if (!events) return;
    const payload = events.map((ev) => {
      const { startDay, endDay } = slotsToDays(ev);
      return { ...ev, startDay, endDay };
    });
    onDataChange(payload);
  }, [events, onDataChange]);

  // กันชน
  const checkCollision = useCallback(
    (target, all, excludeId) =>
      all.some((other) => other.id !== excludeId && isOverlap(target, other)),
    []
  );

  const clampSlot = useCallback(
    (s) => Math.max(0, Math.min(s, totalSlots)),
    [totalSlots]
  );

  const getSlotX = useCallback((slot) => slot * slotWidth, [slotWidth]);

  // ลากอีเวนต์ (snap ทีละครึ่งวัน)
  const handleDragStop = useCallback(
    (e, data, id, nowRow) => {
      setEvents((prev) => {
        const ev = prev.find((x) => x.id === id);
        if (!ev) return prev;

        // x,y เป็นพิกเซล → แปลงเป็นคอลัมน์/แถวแบบปัดเข้ากริด
        const col = Math.round(data.x / slotWidth); // คอลัมน์แบบ "สล็อต"
        const row = Math.round(data.y / ROW_HEIGHT);

        let newStartSlot = clampSlot(col);
        let newEndSlot = clampSlot(newStartSlot + (ev.endSlot - ev.startSlot));
        const carIndex = nowRow + row;

        // ขอบเขตแถวรถ
        if (carIndex < 0 || carIndex >= CarArray.length) return prev;
        // อย่างน้อยต้องกินพื้นที่ >= 1 สล็อต
        if (newEndSlot <= newStartSlot) newEndSlot = newStartSlot + 1;

        const target = { ...ev, startSlot: newStartSlot, endSlot: newEndSlot, carIndex };
        if (checkCollision(target, prev, id)) return prev;

        return prev.map((x) => (x.id === id ? target : x));
      });
    },
    [slotWidth, clampSlot, checkCollision, CarArray.length]
  );

  // ยืด/หด (snap ทีละครึ่งวัน)
  const handleResizeStop = useCallback(
    (e, direction, ref, position, id) => {
      setEvents((prev) => {
        const ev = prev.find((x) => x.id === id);
        if (!ev) return prev;

        let newStartSlot = ev.startSlot;
        let newEndSlot = ev.endSlot;

        if (direction === "left") {
          newStartSlot = clampSlot(Math.round(position.x / slotWidth));
          // ควรน้อยกว่า endSlot อย่างน้อย 1 สล็อต
          newStartSlot = Math.min(newStartSlot, ev.endSlot - 1);
        } else if (direction === "right") {
          newEndSlot = clampSlot(
            Math.round((position.x + ref.offsetWidth) / slotWidth)
          );
          // ควรมากกว่า startSlot อย่างน้อย 1 สล็อต
          newEndSlot = Math.max(newEndSlot, ev.startSlot + 1);
        }

        const target = { ...ev, startSlot: newStartSlot, endSlot: newEndSlot };
        if (checkCollision(target, prev, id)) return prev;

        return prev.map((x) => (x.id === id ? target : x));
      });
    },
    [slotWidth, clampSlot, checkCollision]
  );

  const handleChangeColor = useCallback((color, id) => {
    setEvents((prev) => {
      const ev = prev.find((x) => x.id === id);
      if (!ev) return prev;
      const target = { ...ev, color };
      return prev.map((x) => (x.id === id ? target : x));
    });
  }, []);

  return (
    <div className="pt-2.5 flex-1 overflow-x-scroll overflow-y-hidden pb-6">
      {/* Header: ชื่อวัน + วงกลมวันที่ */}
      <div className="h-[97px] flex flex-row">
        {DateArray.map((date, index) => (
          <div key={index} className="flex border-b border-border">
            <div
              className="flex flex-col gap-2 justify-center items-center"
              style={{ width: dayWidth }}
            >
              <div className="font-medium text-sm">{date.dateString}</div>
              <div className="bg-primary rounded-full w-14 h-14 flex flex-col justify-center items-center text-white text-3xl font-semibold">
                {date.date}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* แถวเวลา: วันละ 2 ช่อง (ฟอนต์เล็ก) */}
      <div className="flex flex-row whitespace-nowrap">
        {Array.from({ length: DateArray.length * SLOTS_PER_DAY }).map((_, i) => {
          const label = i % 2 === 0 ? "00.00-11.59" : "12.00-23.59";
          return (
            <div
              key={i}
              className={`h-8 flex-none flex items-center justify-center
                          border-b border-r border-border
                          text-[10px] leading-none font-medium tracking-tight
                          ${i === 0 ? "border-l border-border" : ""}`}
              style={{ width: slotWidth }}
            >
              {label}
            </div>
          );
        })}
      </div>

      {/* ตารางหลัก: วันละ 2 ช่อง/แถว */}
      <div className="flex flex-row">
        <div className="flex flex-col relative">
          {CarArray.map((car, CarIndex) => (
            <div key={CarIndex} className="h-15 flex flex-row">
              {/* Events ในแถวของรถคันนี้ */}
              {events
                .filter((ev) => ev.carIndex === CarIndex)
                .map((item) => (
                  <CalendarItem
                    key={item.id ?? `${CarIndex}-${item.startSlot}-${item.endSlot}`}
                    width={slotWidth * (item.endSlot - item.startSlot)}
                    dragGrid={[slotWidth, ROW_HEIGHT]}   // สแนปทีละครึ่งวัน
                    resizeGrid={[slotWidth, 1]}           // ยืดทีละครึ่งวัน
                    positionX={getSlotX(item.startSlot)}
                    positionY={0}
                    item={item}
                    onDragStop={(e, data) =>
                      handleDragStop(e, data, item.id, CarIndex)
                    }
                    onResizeStop={(e, direction, ref, delta, position) =>
                      handleResizeStop(e, direction, ref, position, item.id)
                    }
                    onChangeColor={(color) =>
                      handleChangeColor(color, item.id)
                    }
                  />
                ))}

              {/* เส้นกริดหลัก: 2 ช่อง/วัน */}
              {DateArray.map((_, dayIdx) => (
                <div
                  key={dayIdx}
                  className="flex flex-row flex-none"
                  style={{ width: dayWidth }}
                >
                  <div
                    className={`border-b border-r border-border flex-none ${
                      dayIdx === 0 ? "border-l border-border" : ""
                    }`}
                    style={{ width: slotWidth }}
                  />
                  <div
                    className="border-b border-r border-border flex-none"
                    style={{ width: slotWidth }}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
