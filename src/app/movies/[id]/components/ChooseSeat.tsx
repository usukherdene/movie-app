import { Armchair } from "lucide-react";

export const ChooseSeat = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2 rounded-[18px] border border-[#E5E5E5] border-dashed">
        <div className='text-[#737373]'>
            <Armchair size={32}/>
        </div>
        <div className='text-[16px] font-semibold text-[#0A0A0A]'>First, choose your showtime.</div>
        <div className='text-[14px] font-normal text-[#737373]'>Then make yourself comfortable.</div>
    </div>
  )
}
