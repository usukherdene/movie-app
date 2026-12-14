
import { HALLS } from "@/src/app/components/constants/halls";

type BookingProps = {
  movie: MovieDetails;
  selectedSeats: string[];
  setSelectedSeats: React.Dispatch<React.SetStateAction<string[]>>;
  reservedSeats: string[];
};

export const BookSeats = ({
  movie,
  selectedSeats,
  setSelectedSeats,
  reservedSeats,
}: BookingProps) => {
  const hallId = movie.hall;
  const hall = hallId ? HALLS[hallId as keyof typeof HALLS] : undefined;

  if (!hall) return null;

  return (
    <div className="w-full">
      <div className="min-w-[600px] space-y-2 px-2">
        {Array.from({ length: hall.rows }, (_, index) => {
          const rowLabel = String.fromCharCode(65 + index);

          return (
            <div
              key={`row-${index}`}
              className="flex justify-between items-center gap-2"
            >
              <span className="w-4 shrink-0 text-center text-[12px] text-[#0A0A0A] dark:text-[#FAFAFA]">
                {rowLabel}
              </span>

              <div className="flex gap-2 mx-2 sm:mx-6">
                {Array.from({ length: hall.columns }, (_, columnIndex) => {
                  const seatId = rowLabel + String(columnIndex + 1);
                  const isVip = hall.vipRows.includes(rowLabel);
                  const isReserved = reservedSeats.includes(seatId);
                  const isSelected = selectedSeats.includes(seatId);

                  if (hall.removed.includes(seatId)) return null;

                  return (
                    <div key={`column-${columnIndex}`} className="flex">
                      <button
                        disabled={isReserved}
                        onClick={() => {
                          setSelectedSeats((prev) =>
                            prev.includes(seatId)
                              ? prev.filter((seat) => seat !== seatId)
                              : [...prev, seatId]
                          );
                        }}
                        className={`flex flex-col items-center justify-center w-8 h-8 border-b-[3px] rounded-t-[10px] rounded-b-[4px] shrink-0 text-[10px] font-medium transition-colors ${
                          isReserved
                            ? "bg-[#27272A] text-[#71717A] border-b-[#52525B] cursor-not-allowed dark:bg-[#27272A] dark:text-[#71717A] dark:border-b-[#52525B]"
                            : isSelected
                              ? "bg-[#171717] text-white border-b-[#171717] dark:bg-[#F5F5F5] dark:text-[#171717] dark:border-b-[#F5F5F5]"
                              : isVip
                                ? "bg-[#FE9A0033] text-[#461901] border-b-[#E17100] hover:bg-[#FE9A0055] dark:bg-[#FE9A0033] dark:text-[#FFB454] dark:border-b-[#E17100] dark:hover:bg-[#FE9A0055]"
                                : "bg-zinc-500/20 text-[#0A0A0A] border-b-zinc-500/40 hover:bg-zinc-300 dark:bg-[#27272A] dark:text-[#FAFAFA] dark:border-b-[#52525B] dark:hover:bg-[#3F3F46]"
                        }`}
                      >
                        {columnIndex + 1}
                      </button>

                      {hall.aislesAfter.includes(columnIndex + 1) && (
                        <div className="w-6 shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>

              <span className="w-4 shrink-0 text-center text-[12px] text-[#0A0A0A] dark:text-[#FAFAFA]">
                {rowLabel}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
