
import { Armchair } from "lucide-react";
import { format } from "date-fns";
import { HALLS } from "@/src/app/components/constants/halls";
import { DialogSection } from "./Dialog";

type TimeProps = {
  selected: boolean;
  movie: MovieDetails;
  selectedDate: Date;
  selectedSeats: string[];
  onBookingSuccess?: () => void | Promise<void>;
};

export const BookingCard = ({
  selected,
  movie,
  selectedDate,
  selectedSeats,
  onBookingSuccess,
}: TimeProps) => {
  const hall = movie.hall
    ? HALLS[movie.hall as keyof typeof HALLS]
    : undefined;

  const totalPrice = selectedSeats.reduce((total, seat) => {
    const row = seat.match(/^[A-Z]+/)?.[0];
    const isVIP = hall?.vipRows.includes(row ?? "");

    return total + (isVIP ? 40000 : 20000);
  }, 0);

  return (
    <div className="w-full lg:w-[340px] lg:shrink-0 h-fit p-4 sm:p-6 border border-[#E5E5E5] dark:border-[#3F3F46] rounded-[18px] bg-white dark:bg-[#181818]">
      <div className="w-full flex flex-col gap-5">
        <div className="min-h-[20px] w-full flex items-center gap-2">
          <div className="text-[#FB2C36] w-[20px] h-[20px] shrink-0 flex items-center justify-center">
            <Armchair size={18} />
          </div>

          <div className="text-[14px] text-[#0A0A0A] dark:text-[#FAFAFA] font-semibold">
            Your selection
          </div>
        </div>

        <div className="w-full text-[14px] text-[#737373] dark:text-[#A1A1AA] font-normal">
          <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
            <p>{format(selectedDate, "EEE, MMM d, yyyy")}</p>
            <p>·</p>
            <p>{movie.time}</p>
            <p>·</p>
            <p>Hall {movie.hall}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {selectedSeats.map((seat) => {
            const row = seat.match(/^[A-Z]+/)?.[0];
            const isVIP = hall?.vipRows.includes(row ?? "");

            return (
              <div
                key={seat}
                className="min-h-[34px] w-full min-w-0 px-2 flex items-center justify-center border border-[#171717] dark:border-[#A1A1AA] rounded-[10px] text-[11px] sm:text-[12px] text-[#171717] dark:text-[#FAFAFA] whitespace-nowrap"
              >
                {seat} · ₮ {isVIP ? "40,000" : "20,000"}
              </div>
            );
          })}
        </div>

        <div className="min-h-[49px] w-full border-t border-t-[#E5E5E5] dark:border-t-[#3F3F46] flex justify-between items-end gap-2">
          <p className="text-[14px] text-[#737373] dark:text-[#A1A1AA] font-normal mb-[6px] shrink-0">
            {selectedSeats.length} seats
          </p>

          <p className="text-lg sm:text-[24px] text-[#0A0A0A] dark:text-[#FAFAFA] font-bold whitespace-nowrap">
            ₮ {totalPrice.toLocaleString("en-US")}
          </p>
        </div>

        <DialogSection
          movie={movie}
          selectedSeats={selectedSeats}
          selectedDate={selectedDate}
          totalPrice={totalPrice}
          onBookingSuccess={onBookingSuccess}
        />

        <div className="text-[10px] text-[#737373] dark:text-[#A1A1AA] font-normal w-full">
          Seats are reserved when you confirm your booking.
        </div>
      </div>
    </div>
  );
};
