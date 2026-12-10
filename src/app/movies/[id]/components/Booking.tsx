"use client"

import { HALLS, hallIds, SHOWTIMES } from "@/src/app/components/constants/halls"
import { useState } from "react";
import { addDays, format, isSameDay, isToday, isTomorrow } from 'date-fns';



export const Booking = () => {

    const dates = Array.from({ length: 7 }, (_, i) =>
    addDays(new Date(), i)
    );

    const [selectedDate, setSelectedDate] = useState(new Date());

  return (
    <div className='w-[1280px] h-[971px] mx-auto px-8 py-12'>
        <div className="w-full h-full">
            <div className="w-full h-[32px] mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-[32px] h-[32px] bg-[#1717171A] rounded-full text-[#171717] text-[12px] font-semibold flex items-center justify-center">01</div>
                    <div className="text-[20px] text-[#0A0A0A] font-semibold">Pick your moment</div>
                </div>
                <div className="text-[12px] text-[#737373] font-normal">Asia/Ulaanbaatar</div>
            </div>
            <div className="w-full h-[140px] mb-12">
                <div className="flex gap-2">
                    {dates.map((date, index) => (
                            <button key={index} onClick={() => setSelectedDate(date)} className={`w-[96px] h-[64px] border border-[#D6D3D1] rounded-[14px] flex flex-col hover:brightness-90 transition duration-300 ${isSameDay(date, selectedDate) ? "bg-[#171717] text-[#FAFAFA] border border-black" : "bg-white"}`}>
                            <div className={`text-[#0A0A0A] text-[10px] font-medium mt-3 ${isSameDay(date, selectedDate) ? "text-[#FAFAFA]" : ""}`}>
                                {isToday(date) ? "Today" : isTomorrow(date) ? "Tomorrow" : format(date, "EEE")}
                            </div>
                            <div className="text-[14px] font-medium">
                                {format(date, "MMM d")}
                            </div>
                        </button>
                    ))}
                </div>
            </div>
            <div className="w-full h-[631px] bg-red-500"></div>
        </div>
    </div>
  )
}
