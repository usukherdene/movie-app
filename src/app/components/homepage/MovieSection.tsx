"use client"

import { Search } from "lucide-react";
import { CardFeed } from "../card/CardFeed";
import { useState } from "react";

type Props = {
  movies: Movie[];
};

export const MovieSection = ({ movies }: Props) => {

  const [search, setSearch] = useState("");

  const filteredMovies = movies.filter((movie) =>
  movie.title.toLowerCase().includes(search.toLowerCase()));


  return (
    <div className="w-full sm:px-5 md:px-8 lg:px-8 xl:px-8">
      <div className="w-full h-[59px] mt-12 flex justify-between items-end">
        <div className="h-full flex gap-3 items-center pb-6">
          <div className="text-[30px] text-[#0A0A0A] font-bold dark:text-[#FAFAFA]">Now showing</div>
          <div className="text-[14px] text-[#737373] font-normal dark:text-[#A1A1A1]">20 movies</div>
        </div>
        <div className="w-[288px] h-[44px] rounded-full bg-[#F5F5F566] border border-[#D6D3D1] flex items-center dark:bg-[#FFFFFF0B] dark:border-[#525252]">
          <button>
            <Search className="m-3 text-[#737373] font-normal" size={19} />
          </button>
          <input 
            value={search}
            onChange={(e) => setSearch(e.target.value)} 
            type="text" 
            placeholder="Find your next movie" 
            className="placeholder:text-[#737373] placeholder:font-normal focus:outline-none focus:ring-0 focus:border-transparent" />
        </div>
      </div>

      <CardFeed movies={movies} search={search}/>
    </div>
  );
};
