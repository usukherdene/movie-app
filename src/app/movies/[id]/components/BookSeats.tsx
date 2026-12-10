import { HALLS } from "@/src/app/components/constants/halls";

type BookingProps = {
  movie: MovieDetails;
};

export const BookSeats = ({ movie }: BookingProps) => {

  const hallId = movie.hall;

  const hall = hallId ? HALLS[hallId as keyof typeof HALLS] : undefined;

  if (!hall) return null;

  return (
  <div className="w-full h-full space-y-2 items-center">
    {Array.from({ length: hall.rows }, (_, index) => {
      const rowLabel = String.fromCharCode(65 + index);

      return (
        <div key={`row-${index}`} className="flex justify-between items-center">
          {rowLabel}
          <div className="flex gap-2 mx-6">
            {Array.from({ length: hall.columns }, (_, columnIndex) => {

                const seatId = rowLabel + String(Number(columnIndex) + 1);

                const isVip = hall.vipRows.includes(rowLabel);

                if (hall.removed.includes(seatId)) return null;

                return (
                    <div
                        key={`column-${columnIndex}`}
                        className="flex">
                            <button className={` ${isVip ? 
                            "flex flex-col items-start w-8 h-8 px-[13.03px] pt-2 pb-[11px] bg-[#FE9A0033] text-[#461901] border-b border-b-[#E17100] border-b-[3px] rounded-t-[10px] rounded-b-[4px] flex-none text-[10px] font-medium": 
                            "flex flex-col items-start w-8 h-8 px-[13.03px] pt-2 pb-[11px] bg-zinc-500/20 text-foreground border-b border-b-zinc-500/40 border-b-[3px] rounded-t-[10px] rounded-b-[4px] flex-none text-[10px] text-[#0A0A0A] font-medium"}`}>
                                {columnIndex + 1}
                            </button>
                            {hall.aislesAfter.includes(columnIndex + 1) && (
                                <div className="w-6 shrink-0" />
                            )}
                    </div>
  );
})}
          </div>
          {rowLabel}
        </div>
    );
    })}
  </div>
  );
};