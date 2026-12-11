import { BookSeats } from "./BookSeats";

type BookingProps = {
  movie: MovieDetails;
  selectedSeats: string[];
  setSelectedSeats: React.Dispatch<React.SetStateAction<string[]>>;
};

export const SeatScreen = ({movie, selectedSeats, setSelectedSeats,}: BookingProps) => {
  return (
    <div className="w-full h-full flex flex-col justify-between rounded-[18px] border border-[#E5E5E5]">
                            <div className="w-full h-[507px] flex justify-center items-center">
                                <div className="h-[465px] flex flex-col gap-10 items-center">
                                    <div className="w-[451px] h-[45.5px] flex flex-col justify-between">
                                        <div className="w-full h-[16px]">
                                            <svg width="452" height="16" viewBox="0 0 452 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0px_5px_4px_rgba(255,100,103,0.45)]">
                                            <path d="M0 16C0 11.7565 23.768 7.68687 66.0752 4.68629C108.383 1.68571 165.763 0 225.595 0C285.427 0 342.807 1.68571 385.115 4.68629C427.422 7.68687 451.19 11.7565 451.19 16" stroke-width="2" stroke="#FF6467"/>
                                            </svg>
                                        </div>
                                        <div className="w-full h-[12px] text-[9px] font-normal text-[#737373] tracking-[4.5px] flex justify-center">SCREEN THIS WAY</div>
                                    </div>
                                        <BookSeats movie={movie} selectedSeats={selectedSeats} setSelectedSeats={setSelectedSeats}/>
                                </div>
                            </div>
                        </div>
  )
}
