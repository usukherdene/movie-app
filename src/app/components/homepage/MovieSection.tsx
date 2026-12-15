"use client";

import { Search } from "lucide-react";
import { CardFeed } from "../card/CardFeed";
import { useState } from "react";

type Props = {
  movies: Movie[];
};

export const MovieSection = ({ movies }: Props) => {
  const [search, setSearch] = useState("");

  return (
    <div className="w-full px-4 sm:px-5 md:px-8 lg:px-8 xl:px-8">
      <div className="w-full mt-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div className="flex gap-3 items-center">
          <div className="text-[24px] sm:text-[30px] text-[#0A0A0A] font-bold dark:text-[#FAFAFA]">
            Now showing
          </div>
          <div className="text-[14px] text-[#737373] font-normal dark:text-[#A1A1A1]">
            20 movies
          </div>
        </div>

        <div className="w-full md:w-[288px] h-[44px] rounded-full bg-[#F5F5F566] border border-[#D6D3D1] flex items-center dark:bg-[#FFFFFF0B] dark:border-[#525252]">
          <button>
            <Search className="m-3 text-[#737373] font-normal" size={19} />
          </button>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Find your next movie"
            className="w-full min-w-0 placeholder:text-[#737373] placeholder:font-normal focus:outline-none focus:ring-0 focus:border-transparent"
          />
        </div>
      </div>

      <CardFeed movies={movies} search={search} />
    </div>
  );
};
