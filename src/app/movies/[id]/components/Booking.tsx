"use client"

import { HALLS, hallIds, SHOWTIMES } from "@/src/app/components/constants/halls"
import { useState } from "react";
import { addDays, format, isSameDay, isToday, isTomorrow } from 'date-fns';
import { SeatScreen } from "./SeatScreen";
import { ChooseSeat } from "./ChooseSeat";
import { BookingCard } from "./BookingCard";

type BookingProps = {
  movie: MovieDetails;
};

export const Booking = ({ movie }: BookingProps) => {

    const dates = Array.from({ length: 7 }, (_, i) =>
    addDays(new Date(), i)
    );

    const [selectedDate, setSelectedDate] = useState(new Date());

    const [selected, setSelected] = useState(false);

    const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

    const isStarted = (() => {
    if (!movie.time) return false;

    const showtime = new Date(selectedDate);
    const [hours, minutes] = movie.time.split(":").map(Number);

    showtime.setHours(hours, minutes, 0, 0);

    showtime.setHours(showtime.getHours() - 1);
    return new Date() >= showtime;
    })();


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
                    <div onClick={() => {
                        if (!isStarted) setSelected(!selected);}}
                        className={`w-[73px] h-[48px] border rounded-[10px] flex items-center justify-center ${isStarted ? "bg-[#F5F5F5] text-[#A3A3A3] border-[#D6D3D1] cursor-not-allowed" : selected ? "bg-[#1717171A] text-black border-black" : "bg-white text-black border-[#D6D3D1] cursor-pointer"}`}>
                        {isStarted ? "Started" : movie.time ?? "No screening"}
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
                    {selected ? (<SeatScreen movie={movie}/>) : (<ChooseSeat/>)}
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
                <BookingCard selected={selected} selectedDate={selectedDate} movie={movie} selectedSeats={selectedSeats}/>
            </div>
        </div>
    </div>
  )
}
