"use client";

import { Clapperboard, ScanLine, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { Main } from "@/src/app/components/Main"


export default function Home() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <div className="min-h-dvh w-full flex flex-col">



      <header className="relative z-[1] w-full border-b border-[#D6D3D1] py-4 dark:border-[#525252]">
        <div className="mx-auto flex w-full max-w-[80rem] justify-between px-4 sm:px-3 md:px-4 lg:px-6 xl:px-8">
          <div className="flex gap-[5px] mx-2">
            <div className="w-[38px] h-[38px] bg-black rounded-[10px] text-[#ffffff] flex justify-center items-center dark:bg-white dark:text-black">
              <Clapperboard size={22} />
            </div>
            <span className="text-[#0A0A0A] text-[24px] font-black ml-[3px] font-geistSans dark:text-white">Box</span>
            <span className="text-[#0A0A0A] text-[24px] font-black font-geistSans dark:text-white">Office</span>
          </div>
          <div className="w-[183px] h-[32px] flex items-center justify-between mx-8">
            <div className="text-[14px] text-[#171717] font-normal font-geistSans dark:text-white">Now showing</div>
            <button className="border border-black rounded-[10px] w-[32px] h-[32px] flex justify-center items-center dark:border-white">
              <ScanLine size={16} />
            </button>
            <button onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} className="border border-black rounded-[10px] w-[32px] h-[32px] flex justify-center items-center dark:border-white">
              <Moon size={16} />
            </button>
          </div>
        </div>
      </header>



      <Main />



    </div>
  );
}
