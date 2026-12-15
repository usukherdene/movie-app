import { Armchair } from "lucide-react";

export const ChooseSeat = () => {
  return (
    <div className="w-full min-h-[300px] sm:min-h-[400px] flex flex-col items-center justify-center gap-2 px-4 rounded-[18px] border border-[#E5E5E5] dark:border-[#3F3F46] border-dashed bg-white dark:bg-[#181818]">
      <div className="text-[#737373] dark:text-[#A1A1AA]">
        <Armchair size={32} />
      </div>

      <div className="text-[14px] sm:text-[16px] text-center font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">
        First, choose your showtime.
      </div>

      <div className="text-[12px] sm:text-[14px] text-center font-normal text-[#737373] dark:text-[#A1A1AA]">
        Then make yourself comfortable.
      </div>
    </div>
  );
};
