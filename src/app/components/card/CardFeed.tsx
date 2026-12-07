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
  const matchesSearch = movie.title.toLowerCase().includes(search.toLowerCase());

  return matchesHall && matchesSearch;
});

  const handleFilter = (hall: string) => () => {
    setHall(hall);

  };

  return (
    <div>
      <div className="w-full h-[28px] mt-8 flex gap-2 items-center">
        <div className="flex justify-center items-center w-[28px] h-[28px] mr-2">
          <SlidersHorizontal className="text-[#737373] dark:text-[#A1A1A1]" size={16} />
        </div>
        <Badge
          onClick={handleFilter("All halls")}
          variant="outline"
          className={`border h-[28px] px-3 cursor-pointer ${hall === "All halls" ? "bg-[#171717] border-[#000000] text-[#FAFAFA] dark:bg-[#E5E5E5] dark:text-[#171717]" : "border-[#D6D3D1] dark:border-[#525252]"}`}>
            All Halls
        </Badge>
        {hallIds.map((item) => {
          const isSelected = hall === item;
          
          return (
            <Badge
              onClick={handleFilter(item)}
              variant="outline"
              key={item}
              className={`h-[28px] px-3 cursor-pointer ${isSelected ? "bg-[#171717] border-[#000000] text-[#FAFAFA] dark:bg-[#E5E5E5] dark:text-[#171717]" : "border-[#D6D3D1] dark:border-[#525252]"}`}>
                Hall {item}
            </Badge>);
        })}
      </div>
      <div className="grid grid-cols-5 gap-5 mt-8">
        {filteredMovies.map((movie) => (
          <Card movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
};
