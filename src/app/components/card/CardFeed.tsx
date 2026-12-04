"use client";

import { Card } from "./Card";
import { SlidersHorizontal } from "lucide-react";
import { hallIds, HALLS, SHOWTIMES } from "@/src/app/components/constants/halls";
import { Badge } from "@/src/components/ui/badge";
import { useState } from "react";

type Props = {
  movies: Movie[];
};

export const CardFeed = ({ movies }: Props) => {
  const [hall, setHall] = useState("All halls");

  const filteredMovies = movies.filter((movie) => hall === "All halls" || hall === movie.hall);

  const handleFilter = (hall: string) => () => {
    setHall(hall);
  };

  return (
    <div>
      <div className="w-full h-[28px] mt-8 flex gap-2 items-center">
        <div className="flex justify-center items-center w-[28px] h-[28px] mr-2">
          <SlidersHorizontal className="text-[#737373] dark:text-[#A1A1A1]" size={16} />
        </div>
        {hallIds.map((hall) => (
          <Badge onClick={handleFilter(hall)} variant="outline" key={hall} className="border border-[#D6D3D1] dark:border-[#525252] h-[28px] px-3">
            Hall {hall}
          </Badge>
        ))}
      </div>
      <div className="grid grid-cols-5 gap-5 mt-8">
        {filteredMovies.map((movie) => (
          <Card movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
};
