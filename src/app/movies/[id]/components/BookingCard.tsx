import { Armchair } from "lucide-react";
import { format } from "date-fns";
import { HALLS } from "@/src/app/components/constants/halls";
import { DialogSection } from "./Dialog";

type TimeProps = {
  selected: boolean;
  movie: MovieDetails;
  selectedDate: Date;
  selectedSeats: string[];
};

export const BookingCard = ({ selected, movie, selectedDate, selectedSeats }: TimeProps) => {
  const hall = movie.hall ? HALLS[movie.hall as keyof typeof HALLS] : undefined;

  const totalPrice = selectedSeats.reduce((total, seat) => {
    const row = seat.match(/^[A-Z]+/)?.[0];
    const isVIP = hall?.vipRows.includes(row ?? "");

    return total + (isVIP ? 40000 : 20000);
  }, 0);

  return (
    <div className="w-full min-w-0 lg:w-[340px] lg:shrink-0 h-fit p-4 sm:p-6 border border-[#E5E5E5] rounded-[18px]">
      <div className="w-full min-w-0 flex flex-col gap-5">
        {/* Header */}
        <div className="min-h-[20px] w-full flex items-center gap-2">
          <div className="text-[#FB2C36] w-5 h-5 shrink-0 flex items-center justify-center">
            <Armchair size={18} />
          </div>

          <div className="text-[14px] text-[#0A0A0A] font-semibold">Your selection</div>
        </div>

        {/* Movie information */}
        <div className="w-full text-[14px] text-[#737373] font-normal">
          <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
            <p>{format(selectedDate, "EEE, MMM d, yyyy")}</p>
            <p>·</p>
            <p>{movie.time}</p>
            <p>·</p>
            <p>Hall {movie.hall}</p>
          </div>
        </div>

        {/* Selected seats */}
        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          {selectedSeats.map((seat) => {
            const row = seat.match(/^[A-Z]+/)?.[0];
            const isVIP = hall?.vipRows.includes(row ?? "");

            return (
              <div
                key={seat}
                className="min-h-[34px] min-w-0 w-full px-2 flex items-center justify-center border border-[#171717] rounded-[10px] text-[11px] sm:text-[12px] text-[#171717] whitespace-nowrap"
              >
                {seat} · ₮ {isVIP ? "40,000" : "20,000"}
              </div>
            );
          })}
        </div>

        {/* Total */}
        <div className="min-h-[49px] w-full border-t border-t-[#E5E5E5] flex justify-between items-end gap-2">
          <p className="text-[14px] text-[#737373] font-normal mb-[6px] shrink-0">{selectedSeats.length} seats</p>

          <p className="text-lg sm:text-[24px] text-[#0A0A0A] font-bold whitespace-nowrap">₮ {totalPrice.toLocaleString("en-US")}</p>
        </div>

        <DialogSection movie={movie} selectedSeats={selectedSeats} selectedDate={selectedDate} totalPrice={totalPrice} />

        <div className="text-[10px] text-[#737373] font-normal w-full">Seats are reserved when you confirm your booking.</div>
      </div>
    </div>
  );
};
