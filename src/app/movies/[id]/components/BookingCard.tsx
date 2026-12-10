import { Armchair, ArrowRight } from "lucide-react";
import { addDays, format, isSameDay, isToday, isTomorrow } from 'date-fns';

type TimeProps = {
    selected: boolean;
    dates: Date[];
};

export const BookingCard = ({selected, dates}: TimeProps) => {
  return (
    <div className="w-[320px] h-fit p-6 border border-[#E5E5E5] rounded-[18px]">
        <div className="w-full h-full flex flex-col gap-5">
            <div className="h-[20px] w-full flex gap-2">
                <div className="text-[#FB2C36] w-[20px] h-[20px] flex items-center justify-center">
                    <Armchair size={18}/>
                </div>
                <div className="text-[14px] text-[#0A0A0A] font-semibold">Your selection</div>
            </div>
            <div className="h-[20px] w-full text-[14px] text-[#737373] font-normal">
                {dates}
            </div>
            <div className="h-[34px] w-full">
                <div className="border border-[#82181A] rounded-[10px] w-[100px] h-[34px] text-[12px] text-[#171717] font-normal flex items-center justify-center">₮ 20,000</div>
            </div>
            <div className="h-[49px] w-full border-t border-t-[#E5E5E5] flex justify-between items-end">
                <div className="text-[14px] text-[#737373] font-normal mb-[6px]">seats</div>
                <div className="text-[24px] text-[#0A0A0A] font-bold">₮ 40,000</div>
            </div>
            <div className="h-[48px] w-full rounded-[10px] bg-[#171717] border border-black text-[14px] text-[#FAFAFA] font-medium flex items-center justify-center gap-1">
                Continue
                <ArrowRight size={16}/>
            </div>
            <div className="text-[10px] text-[#737373] font-normal h-[15px] w-full">Seats are reserved when you confirm your booking.</div>
        </div>
    </div>
  )
}
