"use client";
import CustomDropdown from "@/components/CustomDropdown";
import CustomInput from "@/components/CustomInput";
import HeaderReservations from "@/components/HeaderReservations";
import PaginationButton from "@/components/PaginationButton";
import { convertDateToMonthYear } from "@/functions/ConvertDate";
import { addMonths, subMonths } from "date-fns";
import React, { useState, useEffect } from "react";

export default function page() {
  const [selectedDate, setselectedDate] = useState(new Date());
  const [sortBy, setsortBy] = useState(null);
  const [nowPage, setnowPage] = useState(1);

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

  return (
    <div>
      <HeaderReservations />
      <div className="p-6 flex flex-col gap-6">
        <div className="bg-white shadow rounded-xl p-3.5 flex flex-col md:flex-row gap-4 md:gap-6">
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full justify-between items-center">
            {/* Left side: Title and Date Navigation */}
            <div className="flex flex-row justify-between md:justify-start items-center w-full md:w-auto gap-4 md:gap-6">
              <div className="text-xl font-semibold">Activity</div>
              <div className="flex flex-row items-center gap-2.5">
                <div className="flex flex-row gap-2.5">
                  <img
                    src="/icons/arrow-circle-left.png"
                    className="w-5 object-contain active:opacity-70 cursor-pointer"
                    onClick={() => {
                      setselectedDate(subMonths(selectedDate, 1));
                    }}
                  />
                  <img
                    src="/icons/arrow-circle-right.png"
                    className="w-5 object-contain active:opacity-70 cursor-pointer"
                    onClick={() => {
                      setselectedDate(addMonths(selectedDate, 1));
                    }}
                  />
                </div>
                <div className="text-lg font-medium">
                  {convertDateToMonthYear(selectedDate)}
                </div>
              </div>
            </div>

            {/* Right side: Search and Sort */}
            <div className="flex flex-row items-center gap-4 w-full md:w-auto">
              <div className="flex-1 md:w-[280px]">
                <CustomInput
                  disabled={false}
                  backgroundColor="transparent"
                  borderColor="var(--primary)"
                  rightIconPath={"/icons/search.png"}
                  placeholder={"Search"}
                  width="100%"
                />
              </div>
              <div className="w-[140px]">
                <CustomDropdown
                  placeholder="Sort by newest"
                  bgColor="white"
                  borderColor="var(--primary)"
                  textColor="var(--primary)"
                  fontWeight="600"
                  paddingVertical={6}
                  rightIconPath={"/icons/arrow-down.png"}
                  data={[
                    {
                      value: "newest",
                      title: "newest",
                    },
                    {
                      value: "oldest",
                      title: "oldest",
                    },
                    {
                      value: "date",
                      title: "date",
                    },
                  ]}
                  value={sortBy}
                  onValueChange={setsortBy}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="min-h-[80vh] bg-white shadow rounded-xl flex flex-col p-3">
          <div className="bg-primary/20 py-3.5 px-7 rounded-xl grid grid-cols-12 gap-x-6 text-sm font-bold items-center">
            <div className="col-span-4 flex items-center px-3">User</div>
            <div className="col-span-6 flex items-center px-3">Activity</div>
            <div className="col-span-2 flex items-center justify-center px-3">Date</div>
          </div>
          <div className=" border-b border-border py-3.5 px-7 grid grid-cols-12 gap-x-6 text-sm font-bold items-center">
            <div className="col-span-4 flex items-center px-3">BK-01-22082025-BKK-2Car</div>
            <div className="col-span-6 flex items-center px-3">Created reservation id #XXXXX</div>
            <div className="col-span-2 flex items-center justify-center px-3">01/07/2025</div>
          </div>
          <div className=" border-b border-border py-3.5 px-7 grid grid-cols-12 gap-x-6 text-sm font-bold items-center">
            <div className="col-span-4 flex items-center px-3">BK-02-22082025-DMK-2Car</div>
            <div className="col-span-6 flex items-center px-3">
              Change car in reservation id #XXXXXX Toyota XXX to reservation id
              #XXXXXX Toyota XXX
            </div>
            <div className="col-span-2 flex items-center justify-center px-3">01/07/2025</div>
          </div>
          <div className="mt-auto py-3.5 px-7 flex flex-row justify-between ">
            <div className="text-sm font-bold">Results 1-20 of 51</div>
            <PaginationButton
              nowPage={nowPage}
              AllPage={3}
              onChange={setnowPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
