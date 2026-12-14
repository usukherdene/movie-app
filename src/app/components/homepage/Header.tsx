"use client";

import { Clapperboard, ScanLine, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="relative z-1 w-full border-b border-[#D6D3D1] py-4 dark:border-[#525252] sticky top-0 z-50 bg-[#FFFFFFCC] backdrop-blur-md dark:bg-[#0A0A0ACC]">
      <div className="mx-auto flex w-full max-w-[75rem] justify-between px-4 sm:px-3 md:px-4 lg:px-6 xl:px-8">
        <div className="flex gap-[5px] mx-2 cursor-pointer">
          <div className="w-[38px] h-[38px] bg-black rounded-[10px] text-[#ffffff] flex justify-center items-center dark:bg-white dark:text-black">
            <Clapperboard size={22} />
          </div>
          <span className="text-[#0A0A0A] text-[24px] font-black ml-[3px] dark:text-white">Box</span>
          <span className="text-[#0A0A0A] text-[24px] font-black dark:text-white">Office</span>
        </div>

        <div className="w-[183px] h-[32px] flex items-center gap-2 justify-end mx-2">
          <button className="border border-black rounded-[10px] w-[32px] h-[32px] flex justify-center items-center dark:border-white transition-transform duration-300 hover:bg-[#F2F2F2] dark:hover:bg-[#303030]">
            <ScanLine size={16} />
          </button>

          <button
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="border border-black rounded-[10px] w-[32px] h-[32px] flex justify-center items-center dark:border-white transition-transform duration-300 hover:bg-[#F2F2F2] dark:hover:bg-[#303030]"
          >
            {mounted ? resolvedTheme === "dark" ? <Sun size={16} /> : <Moon size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
