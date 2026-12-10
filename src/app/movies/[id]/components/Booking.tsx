"use client"

import { HALLS, hallIds, SHOWTIMES } from "@/src/app/components/constants/halls"
import { useState } from "react";
import { addDays, format, isSameDay, isToday, isTomorrow } from 'date-fns';
import { BookSeats } from "./BookSeats";

type BookingProps = {
  movie: MovieDetails;
};

export const Booking = ({ movie }: BookingProps) => {

    const dates = Array.from({ length: 7 }, (_, i) =>
    addDays(new Date(), i)
    );

    const [selectedDate, setSelectedDate] = useState(new Date());

    const [selected, setSelected] = useState(false);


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
                <div className="flex flex-col gap-5">
                    <div className="flex gap-2">
                        {dates.map((date, index) => (
                            <button key={index} onClick={() => (setSelectedDate(date), setSelected(false))} className={`w-[96px] h-[64px] border border-[#D6D3D1] rounded-[14px] flex flex-col hover:brightness-90 transition duration-300 ${isSameDay(date, selectedDate) ? "bg-[#171717] text-[#FAFAFA] border border-black" : "bg-white"}`}>
                            <div className={`text-[#0A0A0A] text-[10px] font-medium mt-3 ${isSameDay(date, selectedDate) ? "text-[#FAFAFA]" : ""}`}>
                                {isToday(date) ? "Today" : isTomorrow(date) ? "Tomorrow" : format(date, "EEE")}
                            </div>
                            <div className="text-[14px] font-medium">
                                {format(date, "MMM d")}
                            </div>
                        </button>
                        ))}
                    </div>
                    <div 
                        onClick={() => setSelected(!selected)}
                        className={`w-[73px] h-[48px] border rounded-[10px] flex items-center justify-center ${selected ? "bg-[#1717171A] text-black border-black" : "bg-white text-black border-[#D6D3D1]"}`}>
                            {movie.time ?? "No screening"}
                    </div>
                </div>
            </div>
            <div className="w-full h-[631px] flex gap-8">
                <div className="w-full h-full flex flex-col gap-6">
                    <div className="w-full h-[32px] flex justify-between items-center">
                        <div className="flex gap-3 items-center">
                            <div className="w-[32px] h-[32px] rounded-full bg-[#1717171A] flex items-center justify-center text-[12px] font-semibold text-[#171717]">02</div>
                            <div className="text-[#0A0A0A] text-[20px] font-semibold">Find your favorite seat</div>
                        </div>
                        <div className="text-[12px] font-normal text-[#737373]">Hall {movie.hall}</div>
                    </div>
                    <div className="w-full h-full flex flex-col justify-between">
                        <div className="w-full h-[507px] flex justify-center items-center">
                            <div className="w-[564px] h-[425px] flex flex-col gap-10 items-center">
                                <div className="w-[451px] h-[45.5px] flex flex-col justify-between">
                                    <div className="w-full h-[16px]">
                                        <svg width="452" height="16" viewBox="0 0 452 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0px_5px_4px_rgba(255,100,103,0.45)]">
                                        <path d="M0 16C0 11.7565 23.768 7.68687 66.0752 4.68629C108.383 1.68571 165.763 0 225.595 0C285.427 0 342.807 1.68571 385.115 4.68629C427.422 7.68687 451.19 11.7565 451.19 16" stroke-width="2" stroke="#FF6467"/>
                                        </svg>
                                    </div>
                                    <div className="w-full h-[12px] text-[9px] font-normal text-[#737373] tracking-[4.5px] flex justify-center">SCREEN THIS WAY</div>
                                </div>
                                    <BookSeats movie={movie}/>
                            </div>
                        </div>
                        <div className="w-full h-[16.5px] flex gap-5 justify-center">
                            <div className="h-full flex items-center gap-2">
                                <div className="w-[12px] h-[12px] rounded-[4px] bg-[#71717B4D]"></div>
                                <div className="text-[11px] font-normal text-[#737373]">Available</div>
                            </div>
                            <div className="h-full flex items-center gap-2">
                                <div className="w-[12px] h-[12px] rounded-[4px] bg-[#171717]"></div>
                                <div className="text-[11px] font-normal text-[#737373]">Selected</div>
                            </div>
                            <div className="h-full flex items-center gap-2">
                                <div className="w-[12px] h-[12px] rounded-[4px] bg-[#27272A]"></div>
                                <div className="text-[11px] font-normal text-[#737373]">Taken</div>
                            </div>
                            <div className="h-full flex items-center gap-2">
                                <div className="w-[12px] h-[12px] rounded-[4px] bg-[#FE9A0033] border border-[#E17100]"></div>
                                <div className="text-[11px] font-normal text-[#737373]">VIP · ₮ 40,000</div>
                            </div>
                        </div>
                        <div className="w-full h-[15px] text-[#737373] text-[10px] font-normal flex justify-center"> seats · Standard ₮ 20,000 · Select up to 8 · Use arrow keys to move between seats</div>
                    </div>
                </div>
                <div className="w-[300px] h-[336px] bg-blue-500 "></div>
            </div>
        </div>
    </div>
  )
}
