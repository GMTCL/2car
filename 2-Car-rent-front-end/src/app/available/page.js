"use client";
import CustomButton from "@/components/CustomButton";
import CustomDropdown from "@/components/CustomDropdown";
import CustomInput from "@/components/CustomInput";
import HeaderReservations from "@/components/HeaderReservations";
import PaginationButton from "@/components/PaginationButton";
import { convertDateToMonthYear } from "@/functions/ConvertDate";
import { addMonths, subMonths } from "date-fns";
import React, { useState } from "react";

export default function page() {
  const [selectedDate, setselectedDate] = useState(new Date());
  const [sortBy, setsortBy] = useState(null);
  const [nowPage, setnowPage] = useState(1);

  return (
    <div>
      <HeaderReservations />
      <div className="p-6 flex flex-col gap-6">
        <div className="flex flex-row justify-between items-center">
          <div className="flex flex-row gap-6 items-center">
            <div className="text-xl font-semibold">Available Cars</div>
            <CustomButton
              text="Today"
              fontWeight="600"
              textColor="var(--primary)"
              bgColor="transparent"
              rightIconPath={"/icons/calendar-outline.png"}
              onClick={()=>{
                setselectedDate(new Date())
              }}
            />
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
          <div className="flex flex-row gap-2.5 ">
            <CustomInput
              disabled={false}
              backgroundColor="transparent"
              borderColor="var(--primary)"
              rightIconPath={"/icons/search.png"}
              placeholder={"Search"}
              inputColor="var(--primary)"
            />
            <CustomDropdown
              placeholder="View all"
              bgColor="white"
              borderColor="var(--primary)"
              textColor="var(--primary)"
              fontWeight="600"
              paddingVertical={10}
              rightIconPath={"/icons/arrow-down.png"}
              data={[
                {
                  value: "all",
                  title: "all",
                },
                {
                  value: "2025",
                  title: "2025",
                },
                {
                  value: "2024",
                  title: "2024",
                },
              ]}
              value={sortBy}
              onValueChange={setsortBy}
            />
            <CustomButton text="Add car" leftIconPath={"/icons/add.png"} />
          </div>
        </div>
        <div className="min-h-[80vh] bg-white shadow rounded-xl flex flex-col p-3">
          <div className="bg-primary/20 py-3.5 px-7 rounded-xl grid grid-cols-12 text-sm font-bold ">
            <div className="px-1 col-span-2">Brand</div>
            <div className="px-1">Photo</div>
            <div className="px-1 col-span-4">Model Name</div>
            <div className="px-1">Year</div>
            <div className="px-1 col-span-2">License Plate</div>
            <div className="px-1 col-span-2">Status</div>
          </div>
          <div className="border-b border-border py-3.5 px-7 grid grid-cols-12 items-center text-sm font-bold">
            <div className="px-1 col-span-2">Toyota</div>
            <div className="px-1">
              <img src="/temp/car.png" className="w-10 object-contain" />
            </div>
            <div className="px-1 col-span-4">Corolla Altis</div>
            <div className="px-1">2022</div>
            <div className="px-1 col-span-2">กข 1234 กทม</div>
            <div className="px-1 col-span-2 ">
              <div className="flex flex-row items-center gap-2.5">
                <div className="p-3 bg-green rounded-full" />
                <div>Available</div>
              </div>
            </div>
          </div>
          <div className="border-b border-border py-3.5 px-7 grid grid-cols-12 items-center text-sm font-bold">
            <div className="px-1 col-span-2">Toyota</div>
            <div className="px-1">
              <img src="/temp/car.png" className="w-10 object-contain" />
            </div>
            <div className="px-1 col-span-4">Corolla Altis</div>
            <div className="px-1">2022</div>
            <div className="px-1 col-span-2">กข 1234 กทม</div>
            <div className="px-1 col-span-2 ">
              <div className="flex flex-row items-center gap-2.5">
                <div className="p-3 bg-red rounded-full" />
                <div>Unavailable</div>
              </div>
            </div>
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
