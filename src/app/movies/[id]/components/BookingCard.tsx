import { Armchair, ArrowRight } from "lucide-react";
import { addDays, format, isSameDay, isToday, isTomorrow } from 'date-fns';

type TimeProps = {
    selected: boolean;
    movie: MovieDetails;
    selectedDate: Date;
    selectedSeats: string[];
};

export const BookingCard = ({selected, movie, selectedDate, selectedSeats}: TimeProps) => {

    const totalPrice = selectedSeats.length * 20000;
    
  return (
    <div className="w-[340px] h-fit p-6 border border-[#E5E5E5] rounded-[18px]">
        <div className="w-full h-full flex flex-col gap-5">
            <div className="h-[20px] w-full flex gap-2">
                <div className="text-[#FB2C36] w-[20px] h-[20px] flex items-center justify-center">
                    <Armchair size={18}/>
                </div>
                <div className="text-[14px] text-[#0A0A0A] font-semibold">Your selection</div>
            </div>
            <div className="h-[20px] w-full text-[14px] text-[#737373] font-normal">
                <div className="flex gap-1">
                    <p>{format(selectedDate, "EEE, MMM d, yyyy")}</p>  · 
                    <p>{movie.time}</p>  · 
                    <p>Hall {movie.hall}</p>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {selectedSeats.map((seat) => (
                    <div key={seat} className="h-[68px] flex items-center justify-center border border-[#A3A3A3] rounded-[20px] text-[22px]">
                        {seat} · ₮ 20,000
                    </div>))}
            </div>
            <div className="h-[49px] w-full border-t border-t-[#E5E5E5] flex justify-between items-end">
                <p className="text-[14px] text-[#737373] font-normal mb-[6px]">
                    {selectedSeats.length} seats
                </p>
                <p className="text-[24px] text-[#0A0A0A] font-bold">
                    ₮ {totalPrice.toLocaleString("en-US")}
                </p>
            </div>
            <div className={`h-[48px] w-full rounded-[10px] bg-[#171717] border border-black text-[14px] text-[#FAFAFA] font-medium flex items-center justify-center gap-1 disabled=${selectedSeats.length === 0}`}>
                Continue
                <ArrowRight size={16}/>
            </div>
            <div className="text-[10px] text-[#737373] font-normal h-[15px] w-full">Seats are reserved when you confirm your booking.</div>
        </div>
    </div>
  )
}
