"use client"

import { HALLS, hallIds, SHOWTIMES } from "@/src/app/components/constants/halls"
import { useState } from "react";

export const Booking = () => {

const [selectedDate, setSelectedDate] = useState(1);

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
            <div className="w-full h-[140px] bg-red-500 mb-12">
               
            </div>
            <div className="w-full h-[631px] bg-red-500"></div>
        </div>
    </div>
  )
}
