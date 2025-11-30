"use client";
import React, { useEffect, useState, useCallback, useRef } from "react";
import CustomButton from "./CustomButton";
import { usePathname, useRouter } from "next/navigation";

/** สีให้เลือก (แก้/เพิ่มได้) */
const COLORS = [
  "#F47C74", "#57C18A", "#54C8DF", "#B28EF1", "#63727D",
  "#2B7060", "#FFD26A", "#F3C5AA", "#F68DB1",
];

/** ปุ่มเลือกสีรูปแบบพาเลตแท่ง */
function StatusPicker({ value, onChange, label = "Status", colors = COLORS }) {
  const [open, setOpen] = useState(false);
  const popRef = useRef(null);

  // ปิดเมื่อคลิกนอก / กด Esc
  useEffect(() => {
    function onDocClick(e) {
      if (!popRef.current) return;
      if (!open) return;
      if (!popRef.current.contains(e.target)) setOpen(false);
    }
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="relative select-none" ref={popRef}>
      <div className="flex items-center gap-2 text-white">
        <span className="text-sm">{label}</span>
        <button
          type="button"
          aria-label={`Pick ${label} color`}
          className="w-6 h-6 rounded-md border-2 focus:outline-none focus:ring-2 focus:ring-white/40"
          style={{ backgroundColor: value, borderColor: "#40566B" }}
          onClick={() => setOpen((o) => !o)}
        />
      </div>

      {open && (
        <div className="absolute top-8 left-0 z-50">
          <div className="bg-[#40566B] rounded-md shadow-lg px-2 py-1">
            <div className="flex items-center gap-2 p-1">
              {colors.map((c) => {
                const selected = c.toLowerCase() === value?.toLowerCase();
                return (
                  <button
                    key={c}
                    type="button"
                    title={c}
                    className={`w-6 h-6 rounded-[4px] relative outline-none
                                focus:ring-2 focus:ring-white/40
                                ${selected ? "ring-2 ring-white/70" : ""}`}
                    style={{ backgroundColor: c }}
                    onClick={() => {
                      onChange(c);
                      setOpen(false);
                    }}
                  >
                    {/* กล่องด้านในให้ลุคตามรูป (กลางเข้มขึ้นนิด ๆ) */}
                    <span className="absolute inset-1 rounded-[3px] bg-black/15 pointer-events-none" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function HeaderReservations({
  // ตั้งค่าเริ่มต้น/จำนวนสถานะได้ที่นี่
  defaultStatuses = [
    { id: 1, label: "Status", color: COLORS[0] },
    { id: 2, label: "Status", color: COLORS[2] },
    { id: 3, label: "Status", color: COLORS[4] },
    { id: 4, label: "Status", color: COLORS[6] },
    { id: 5, label: "Status", color: COLORS[8] },
  ],
  onStatusesChange = () => {},
}) {
  const router = useRouter();
  const path = usePathname();

  const [statuses, setStatuses] = useState(defaultStatuses);
  useEffect(() => onStatusesChange(statuses), [statuses, onStatusesChange]);

  const setStatusColor = useCallback((id, color) => {
    setStatuses((prev) => prev.map((s) => (s.id === id ? { ...s, color } : s)));
  }, []);

  // Responsive: detect mobile screen
  const [isMobile, setIsMobile] = useState(false);
  // Responsive: detect tablet screens
  const [isTablet, setIsTablet] = useState(false);
  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Hamburger menu state
  const [menuOpen, setMenuOpen] = useState(false);
  // Mobile: status dropdown state
  const [statusOpen, setStatusOpen] = useState(false);
  const statusRef = useRef(null);

  // Close mobile status dropdown on outside click or Escape
  useEffect(() => {
    function onDocClick(e) {
      if (!statusRef.current) return;
      if (!statusOpen) return;
      if (!statusRef.current.contains(e.target)) setStatusOpen(false);
    }
    function onKey(e) {
      if (e.key === "Escape") setStatusOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [statusOpen]);

  const isCalendar = path === "/";
  const isHistory = path?.startsWith("/history");

  return (
    <div className="bg-primary shadow px-6 py-[10px] flex items-center justify-between gap-4 min-h-[60px]">
      {/* Desktop: normal nav (but show mobile-style Status button on tablet) */}
      {!(isMobile) && <>
        {/* เมนูซ้าย */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <CustomButton
            text="Calendar"
            bgColor={isCalendar ? "white" : null}
            textColor={isCalendar ? "var(--primary)" : "white"}
            leftIconPath={isCalendar ? "/icons/calendar.png" : "/icons/calendar-white.png"}
            onClick={() => router.push("/")}
          />
          <CustomButton
            text="History"
            bgColor={isHistory ? "white" : null}
            textColor={isHistory ? "var(--primary)" : "white"}
            leftIconPath={isHistory ? "/icons/history.png" : "/icons/history-white.png"}
            onClick={() => router.push("/history")}
          />
          {/* If tablet, show Status button here to match requirement */}
          {(isTablet) && (
            <div className="flex items-center gap-2">
              <div className="relative" ref={statusRef}>
                <CustomButton
                  text="Status"
                  bgColor={statusOpen ? "white" : null}
                  textColor={statusOpen ? "var(--primary)" : "white"}
                  rightIconPath={statusOpen ? "/icons/arrow-down.png" : "/icons/arrow-down-white.png"}
                  onClick={() => setStatusOpen((s) => !s)}
                />
                {statusOpen && (
                  <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 z-50 w-64 max-w-[90vw]">
                    <div className="bg-white rounded-md shadow-lg p-3">
                      <div className="flex flex-col gap-2">
                        {statuses.map((s) => (
                          <div key={s.id} className="flex items-center justify-between">
                            <div className="text-sm font-medium text-primary">{s.label}</div>
                            <StatusPicker
                              label={s.label}
                              value={s.color}
                              onChange={(c) => setStatusColor(s.id, c)}
                              colors={COLORS}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
          {/* เส้นคั่น */}
          <div className="h-6 w-px bg-white/40 mx-2" />
        </div>
        {/* แถบ Status + พาเลต (desktop only) */}
        {!(isMobile || isTablet) && (
          <div className="flex items-center gap-4 flex-1 min-w-0">
            {statuses.map((s) => (
              <StatusPicker
                key={s.id}
                label={s.label}
                value={s.color}
                onChange={(c) => setStatusColor(s.id, c)}
              />
            ))}
          </div>
        )}
        {/* ฝั่งขวา */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="h-6 w-px bg-white/40" />
          <div className="pr-4 py-2">
            <img src="/icons/notifcations.png" className="w-5 object-contain" />
          </div>
          <div className="flex items-center gap-3 active:opacity-70 cursor-pointer select-none">
            <div className="p-4 bg-white rounded-full" />
            <img src="/icons/arrow-down-white.png" className="w-5 object-contain" />
          </div>
          <CustomButton
            text="Switch Branch"
            bgColor="white"
            textColor="var(--primary)"
            rightIconPath={"/icons/swap.png"}
            fontWeight="600"
            paddingHorizaltal={20}
          />
          <div className="flex items-center gap-1 text-xs text-white">
            <img src="/icons/flag-thailand.png" className="w-5 object-contain" />
            <div>TH</div>
          </div>
        </div>
      </>}

  {/* Mobile: hamburger menu */}
      {(isMobile) && <>
        <div className="flex items-center justify-between w-full">
          {/* Left group: Calendar, History, Status (kept together) */}
          <div className="flex items-center gap-2 flex-nowrap">
            <CustomButton
              text="Calendar"
              bgColor={isCalendar ? "white" : null}
              textColor={isCalendar ? "var(--primary)" : "white"}
              leftIconPath={isCalendar ? "/icons/calendar.png" : "/icons/calendar-white.png"}
              onClick={() => router.push("/")}
            />
            <CustomButton
              text="History"
              bgColor={isHistory ? "white" : null}
              textColor={isHistory ? "var(--primary)" : "white"}
              leftIconPath={isHistory ? "/icons/history.png" : "/icons/history-white.png"}
              onClick={() => router.push("/history")}
            />
            <div className="relative" ref={statusRef}>
              <CustomButton
                text="Status"
                bgColor={statusOpen ? "white" : null}
                textColor={statusOpen ? "var(--primary)" : "white"}
                rightIconPath={statusOpen ? "/icons/arrow-down.png" : "/icons/arrow-down-white.png"}
                onClick={() => setStatusOpen((s) => !s)}
              />
              {statusOpen && (
                <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 z-50 w-64 max-w-[90vw]">
                  <div className="bg-white rounded-md shadow-lg p-3">
                    <div className="flex flex-col gap-2">
                      {statuses.map((s) => (
                        <div key={s.id} className="flex items-center justify-between">
                          <div className="text-sm font-medium text-primary">{s.label}</div>
                          <StatusPicker
                            label={s.label}
                            value={s.color}
                            onChange={(c) => setStatusColor(s.id, c)}
                            colors={COLORS}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* Hamburger icon (right) */}
          <button
            className="p-2 rounded focus:outline-none"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect y="6" width="28" height="2.5" rx="1.25" fill="white" />
              <rect y="13" width="28" height="2.5" rx="1.25" fill="white" />
              <rect y="20" width="28" height="2.5" rx="1.25" fill="white" />
            </svg>
          </button>
        </div>
        {/* Drawer/Modal */}
        {menuOpen && (
          <div className="fixed inset-0 z-50 bg-black/40 flex justify-end">
            <div className="bg-white w-4/5 max-w-xs h-full flex flex-col shadow-lg animate-slide-in">
              {/* Header: Profile + Close */}
              <div className="bg-primary px-6 py-3 flex items-center justify-between min-h-[60px]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                    {/* โปรไฟล์รูป (mock) */}
                  </div>
                  <div className="flex flex-col text-white">
                    <span className="text-sm font-semibold">User Name</span>
                    <span className="text-xs">Admin</span>
                  </div>
                </div>
                <button
                  className="p-2 rounded focus:outline-none"
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    <path d="M18 6L6 18" stroke="white" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              {/* Menu */}
              <div className="flex-1 flex flex-col gap-0 px-6 pt-4 pb-2">
                {/* Calendar */}
                <button
                  className="flex items-center gap-3 w-full bg-primary/90 text-white font-semibold rounded-xl px-4 py-3 mb-4"
                  onClick={() => { router.push("/"); setMenuOpen(false); }}
                >
                  <img src="/icons/calendar.png" className="w-5" />
                  <span>Calendar</span>
                </button>
                {/* History */}
                <button
                  className="flex items-center gap-3 w-full text-primary font-semibold rounded-xl px-4 py-3 mb-4 bg-transparent"
                  onClick={() => { router.push("/history"); setMenuOpen(false); }}
                >
                  <img src="/icons/history.png" className="w-5" />
                  <span>History</span>
                </button>
                <hr className="my-2 border-gray-200" />
                {/* Notification */}
                <button
                  className="flex items-center gap-3 w-full text-primary font-semibold rounded-xl px-4 py-3 mb-4 bg-transparent"
                  onClick={() => {}}
                >
                  <img src="/icons/notifcations.png" alt="Notification" className="w-5" />
                  <span>Notification</span>
                </button>
                <hr className="my-2 border-gray-200" />
                {/* Switch Branch */}
                <button
                  className="flex items-center gap-3 w-full text-primary font-semibold rounded-xl px-4 py-3 mb-4 bg-transparent"
                  onClick={() => {}}
                >
                  <img src="/icons/swap.png" alt="Switch Branch" className="w-5" />
                  <span>Switch Branch</span>
                </button>
                <hr className="my-2 border-gray-200" />
                {/* Sign Out */}
                <button
                  className="flex items-center gap-3 w-full text-primary font-semibold rounded-xl px-4 py-3 mb-4 bg-transparent"
                  onClick={() => {}}
                >
                  <img src="/icons/close.png" alt="Sign Out" className="w-5" />
                  <span>Sign Out</span>
                </button>
              </div>
              {/* Footer: TH flag */}
              <div className="flex items-center justify-center pb-4">
                <img src="/icons/flag-thailand.png" className="w-6 mr-2" />
                <span className="text-primary text-xs font-semibold">TH</span>
              </div>
            </div>
          </div>
        )}
      </>}
    </div>
  );
}
