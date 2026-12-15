"use client";

import { Card } from "./Card";
import { SlidersHorizontal } from "lucide-react";
import { hallIds } from "@/src/app/components/constants/halls";
import { Badge } from "@/src/components/ui/badge";
import { useState } from "react";

type Props = {
  movies: Movie[];
  search: string;
};

export const CardFeed = ({ movies, search }: Props) => {
  const [hall, setHall] = useState("All halls");

  const filteredMovies = movies.filter((movie) => {
    const matchesHall = hall === "All halls" || hall === movie.hall;
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesHall && matchesSearch;
  });

  const handleFilter = (hall: string) => () => {
    setHall(hall);
  };

  return (
    <div className="w-full">
      <div className="w-full mt-8 pb-4 border-b border-[#D6D3D1] dark:border-[#525252]">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="flex justify-center items-center w-8 h-11 shrink-0 mr-1">
            <SlidersHorizontal
              className="text-[#737373] dark:text-[#A1A1A1]"
              size={16}
            />
          </div>

          <Badge
            onClick={handleFilter("All halls")}
            variant="outline"
            className={`h-11 sm:h-[28px] px-2 sm:px-5 rounded-full text-base sm:text-[14px] cursor-pointer ${
              hall === "All halls"
                ? "bg-[#171717] border-[#000000] text-[#FAFAFA] dark:bg-[#E5E5E5] dark:text-[#171717]"
                : "border-[#D6D3D1] dark:border-[#525252]"
            }`}
          >
            All halls
          </Badge>

          {hallIds.map((item) => {
            const isSelected = hall === item;

            return (
              <Badge
                key={item}
                onClick={handleFilter(item)}
                variant="outline"
                className={`h-[28px] px-2 sm:px-5 rounded-full text-base sm:text-[14px] cursor-pointer ${
                  isSelected
                    ? "bg-[#171717] border-[#000000] text-[#FAFAFA] dark:bg-[#E5E5E5] dark:text-[#171717]"
                    : "border-[#D6D3D1] dark:border-[#525252]"
                }`}
              >
                Hall {item}
              </Badge>
            );
          })}
        </div>
      </div>

      <div className="max-w-[1216px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5 sm:gap-6 lg:gap-6 mt-10 sm:mt-14">
        {filteredMovies.map((movie) => (
          <Card movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
};
