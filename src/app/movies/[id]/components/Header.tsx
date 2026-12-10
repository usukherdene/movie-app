import { Clapperboard, ScanLine, Moon } from "lucide-react";


export const Header = () => {
  return (
    <header className="w-full h-[4rem] bg-[#FFFFFFCC] flex justify-center sticky top-0 z-50 backdrop-blur-md">
        <div className="max-w-[80rem] w-full h-full flex items-center sm:px-5 md:px-8 lg:px-8 xl:px-8 justify-between">
            <div className="w-[200px] h-[38px] flex gap-2">
                <div className="w-[38px] h-[38px] rounded-[10px] bg-black text-white flex items-center justify-center">
                    <Clapperboard size={22}/>
                </div>
                <span className="text-[24px] text-black font-black">Box</span>
                <span className="text-[24px] text-black font-black">Office</span>
            </div>
            <div className="w-[200px] h-[38px] flex gap-4 justify-end items-center">
                <div className="text-[#737373] text-[14px] font-normal">Now showing</div>
                <div className="border border-[#000000] rounded-[10px] w-[32px] h-[32px] flex items-center justify-center"><ScanLine size={16}/></div>
                <div className="border border-[#000000] rounded-[10px] w-[32px] h-[32px] flex items-center justify-center"><Moon size={16}/></div>
            </div>
        </div>
    </header>
  )
}
