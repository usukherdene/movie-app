
"use client";

import { HALLS } from "@/src/app/components/constants/halls";
import { useEffect, useState } from "react";
import {
  addDays,
  format,
  isSameDay,
  isToday,
  isTomorrow,
} from "date-fns";
import { SeatScreen } from "./SeatScreen";
import { ChooseSeat } from "./ChooseSeat";
import { BookingCard } from "./BookingCard";

type BookingProps = {
  movie: MovieDetails;
};

export const Booking = ({ movie }: BookingProps) => {
  const dates = Array.from({ length: 7 }, (_, i) =>
    addDays(new Date(), i)
  );

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selected, setSelected] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const [reservedSeats, setReservedSeats] = useState<string[]>([]);
  const [isLoadingSeats, setIsLoadingSeats] = useState(false);

  const hall = movie.hall
    ? HALLS[movie.hall as keyof typeof HALLS]
    : undefined;

  const totalSeats = hall
    ? hall.rows * hall.columns - hall.removed.length
    : 0;

  const isStarted = (() => {
    if (!movie.time) return false;

    const showtime = new Date(selectedDate);
    const [hours, minutes] = movie.time.split(":").map(Number);

    showtime.setHours(hours, minutes, 0, 0);
    showtime.setHours(showtime.getHours() - 1);

    return new Date() >= showtime;
  })();

  // Fetch reserved seats from Vercel Blob
  useEffect(() => {
    if (!selected || !movie.time || !movie.hall) {
      setReservedSeats([]);
      return;
    }

    let isActive = true;

    const fetchReservedSeats = async () => {
      try {
        setIsLoadingSeats(true);

        const params = new URLSearchParams({
          movieId: String(movie.id),
          date: format(selectedDate, "yyyy-MM-dd"),
          time: movie.time!,
          hall: movie.hall!,
        });

        const response = await fetch(
          `/api/seats?${params.toString()}`,
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch reserved seats");
        }

        const data = await response.json();

        if (isActive) {
          const seats: string[] = data.seats ?? [];

          setReservedSeats(seats);

          // Remove seats that have already been reserved
          setSelectedSeats((prev) =>
            prev.filter((seat) => !seats.includes(seat))
          );
        }
      } catch (error) {
        console.error("Fetch reserved seats error:", error);

        if (isActive) {
          setReservedSeats([]);
        }
      } finally {
        if (isActive) {
          setIsLoadingSeats(false);
        }
      }
    };

    fetchReservedSeats();

    return () => {
      isActive = false;
    };
  }, [selected, selectedDate, movie.id, movie.time, movie.hall]);

  // Refresh reserved seats after successful booking
  const refreshReservedSeats = async () => {
    if (!movie.time || !movie.hall) return;

    const params = new URLSearchParams({
      movieId: String(movie.id),
      date: format(selectedDate, "yyyy-MM-dd"),
      time: movie.time,
      hall: movie.hall,
    });

    const response = await fetch(
      `/api/seats?${params.toString()}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Failed to refresh reserved seats");
    }

    const data = await response.json();

    setReservedSeats(data.seats ?? []);
    setSelectedSeats([]);
  };

  return (
    <div className="w-full max-w-[1280px] min-h-screen mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 bg-white dark:bg-[#09090B]">
      <div className="w-full min-w-0">

        {/* Step 01 */}
        <div className="w-full min-h-[32px] mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 shrink-0 bg-[#1717171A] dark:bg-[#27272A] rounded-full text-[#171717] dark:text-[#FAFAFA] text-[12px] font-semibold flex items-center justify-center">
              01
            </div>

            <div className="text-base sm:text-[20px] text-[#0A0A0A] dark:text-[#FAFAFA] font-semibold">
              Pick your moment
            </div>
          </div>

          <div className="text-[12px] text-[#737373] dark:text-[#A1A1AA] font-normal shrink-0">
            Asia/Ulaanbaatar
          </div>
        </div>

        {/* Date selection */}
        <div className="w-full mb-10 sm:mb-12 flex flex-col gap-4">

          {/* Dates */}
          <div className="w-full min-w-0">
            <div className="w-full flex gap-2 overflow-x-auto pb-2">
              {dates.map((date, index) => {
                const active = isSameDay(date, selectedDate);

                return (
                  <button
                    key={index}
                    onClick={() => {
                      setSelectedDate(date);
                      setSelected(false);
                      setSelectedSeats([]);
                      setReservedSeats([]);
                    }}
                    className={`w-[96px] h-[64px] shrink-0 border rounded-[14px] flex flex-col items-center justify-center transition duration-300 hover:brightness-90 ${
                      active
                        ? "bg-[#171717] text-[#FAFAFA] border-black dark:bg-[#F5F5F5] dark:text-[#171717] dark:border-[#F5F5F5]"
                        : "bg-white text-[#0A0A0A] border-[#D6D3D1] dark:bg-[#181818] dark:text-[#FAFAFA] dark:border-[#3F3F46]"
                    }`}
                  >
                    <div className="text-[10px] font-medium">
                      {isToday(date)
                        ? "Today"
                        : isTomorrow(date)
                          ? "Tomorrow"
                          : format(date, "EEE")}
                    </div>

                    <div className="text-[14px] font-medium">
                      {format(date, "MMM d")}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Showtime */}
          <button
            disabled={isStarted || !movie.time}
            onClick={() => setSelected(!selected)}
            className={`w-full sm:w-[73px] h-[48px] sm:h-[48px] sm:shrink-0 border rounded-[10px] flex items-center justify-center transition ${
              isStarted
                ? "bg-[#F5F5F5] text-[#A3A3A3] border-[#D6D3D1] cursor-not-allowed dark:bg-[#27272A] dark:text-[#71717A] dark:border-[#3F3F46]"
                : selected
                  ? "bg-[#1717171A] text-black border-black dark:bg-[#F5F5F5] dark:text-[#171717] dark:border-[#F5F5F5]"
                  : "bg-white text-black border-[#D6D3D1] dark:bg-[#181818] dark:text-[#FAFAFA] dark:border-[#3F3F46]"
            }`}
          >
            {isStarted ? "Started" : (movie.time ?? "No screening")}
          </button>
        </div>

        {/* Step 02 + Booking */}
        <div className="w-full min-w-0 flex flex-col lg:flex-row gap-8">

          {/* Seat selection */}
          <div className="w-full min-w-0 flex flex-col gap-6">

            <div className="w-full min-h-[32px] flex flex-wrap justify-between items-center gap-3">
              <div className="flex gap-3 items-center min-w-0">
                <div className="w-8 h-8 shrink-0 rounded-full bg-[#1717171A] dark:bg-[#27272A] flex items-center justify-center text-[12px] font-semibold text-[#171717] dark:text-[#FAFAFA]">
                  02
                </div>

                <div className="text-[#0A0A0A] dark:text-[#FAFAFA] text-base sm:text-[20px] font-semibold">
                  Find your favorite seat
                </div>
              </div>

              <div className="text-[12px] font-normal text-[#737373] dark:text-[#A1A1AA] shrink-0">
                Hall {movie.hall}
              </div>
            </div>

            {selected ? (
              <div className="w-full min-w-0">

                {isLoadingSeats ? (
                  <div className="w-full min-h-[400px] flex items-center justify-center text-sm text-[#737373] dark:text-[#A1A1AA]">
                    Loading seats...
                  </div>
                ) : (
                  <div className="w-full overflow-x-auto">
                    <div className="min-w-[760px]">
                      <SeatScreen
                        movie={movie}
                        selectedSeats={selectedSeats}
                        setSelectedSeats={setSelectedSeats}
                        reservedSeats={reservedSeats}
                      />
                    </div>
                  </div>
                )}

                {/* Seat legend */}
                <div className="w-full min-h-[16.5px] flex flex-wrap gap-x-5 gap-y-2 justify-center mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-[4px] bg-[#71717B4D]" />
                    <div className="text-[11px] text-[#737373] dark:text-[#A1A1AA]">
                      Available
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-[4px] bg-[#171717] dark:bg-[#F5F5F5]" />
                    <div className="text-[11px] text-[#737373] dark:text-[#A1A1AA]">
                      Selected
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-[4px] bg-[#27272A]" />
                    <div className="text-[11px] text-[#737373] dark:text-[#A1A1AA]">
                      Taken
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-[4px] bg-[#FE9A0033] border border-[#E17100]" />
                    <div className="text-[11px] text-[#737373] dark:text-[#A1A1AA]">
                      VIP · ₮ 40,000
                    </div>
                  </div>
                </div>

                <div className="w-full mt-3 text-[#737373] dark:text-[#A1A1AA] text-[10px] flex flex-wrap justify-center text-center">
                  {totalSeats} seats · Standard ₮ 20,000 · Select up to 8 · Use arrow keys to move between seats
                </div>
              </div>
            ) : (
              <ChooseSeat />
            )}
          </div>

          {/* Booking card */}
          <div className="w-full min-w-0 lg:w-[340px] lg:shrink-0">
            <BookingCard
              selected={selected}
              movie={movie}
              selectedDate={selectedDate}
              selectedSeats={selectedSeats}
              onBookingSuccess={refreshReservedSeats}
            />
          </div>

        </div>
      </div>
    </div>
  );
};
