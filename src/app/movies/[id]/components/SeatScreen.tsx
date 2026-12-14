
import { BookSeats } from "./BookSeats";

type BookingProps = {
  movie: MovieDetails;
  selectedSeats: string[];
  setSelectedSeats: React.Dispatch<React.SetStateAction<string[]>>;
  reservedSeats: string[];
};

export const SeatScreen = ({
  movie,
  selectedSeats,
  setSelectedSeats,
  reservedSeats,
}: BookingProps) => {
  return (
    <div className="w-full min-w-0 min-h-[400px] flex flex-col justify-between rounded-[18px] border border-[#E5E5E5] dark:border-[#3F3F46] dark:bg-[#181818]">
      <div className="w-full min-h-[400px] sm:min-h-[507px] flex justify-center items-center py-6 sm:py-8 overflow-hidden">
        <div className="w-full min-w-0 flex flex-col gap-8 sm:gap-10 items-center">
          <div className="w-[min(451px,90%)] h-[45.5px] flex flex-col justify-between shrink-0">
            <div className="w-full h-[16px]">
              <svg
                viewBox="0 0 452 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full drop-shadow-[0px_5px_4px_rgba(255,100,103,0.45)]"
              >
                <path
                  d="M0 16C0 11.7565 23.768 7.68687 66.0752 4.68629C108.383 1.68571 165.763 0 225.595 0C285.427 0 342.807 1.68571 385.115 4.68629C427.422 7.68687 451.19 11.7565 451.19 16"
                  strokeWidth="2"
                  stroke="#FF6467"
                />
              </svg>
            </div>

            <div className="w-full h-[12px] text-[9px] font-normal text-[#737373] dark:text-[#A1A1AA] tracking-[4.5px] flex justify-center">
              SCREEN THIS WAY
            </div>
          </div>

          <div className="w-full flex justify-center">
            <div className="min-w-[600px] flex justify-center">
              <BookSeats
                movie={movie}
                selectedSeats={selectedSeats}
                setSelectedSeats={setSelectedSeats}
                reservedSeats={reservedSeats}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
