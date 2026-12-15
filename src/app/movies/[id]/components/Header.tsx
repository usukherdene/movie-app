"use client";

import { Clapperboard, ScanLine, Moon, Sun } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export const Header = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = theme === "dark";

  return (
    <header className="sticky top-0 z-50 w-full h-[4rem] bg-background/80 backdrop-blur-md border-b border-border flex justify-center">
      <div className="max-w-[80rem] w-full h-full px-4 sm:px-5 md:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-[38px] h-[38px] rounded-[10px] bg-foreground text-background flex items-center justify-center">
            <Clapperboard size={22} />
          </div>

          <span className="text-[24px] text-foreground font-black">
            Box Office
          </span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden sm:block text-muted-foreground text-[14px]">
            Now showing
          </div>

          <Link
            href="/scan"
            aria-label="Open scanner"
            className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-border text-foreground"
          >
            <ScanLine size={16} />
          </Link>

          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Toggle theme"
            className="border border-border rounded-[10px] w-[32px] h-[32px] flex items-center justify-center text-foreground"
          >
            {mounted ? (
              isDark ? (
                <Sun size={16} />
              ) : (
                <Moon size={16} />
              )
            ) : (
              <Moon size={16} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
