import Link from "next/link";
import { Badge } from "@/src/components/ui/badge";
import { Clock } from "lucide-react";
import { GENRES } from "../constants/genres";

type CardProps = {
  movie: Movie;
};

export const Card = ({ movie }: CardProps) => {
  const movieGenres = movie.genre_ids.map((genre) => GENRES[genre]).join(" · ");

  return (
    <Link href={`/movies/${movie.id}`}>
      <div className="w-full min-w-0 min-h-[435px] rounded-[16px] shadow-[0_4px_10px_1px_rgba(0,0,0,0.25)] hover:border-[#D6D3D1] flex flex-col overflow-hidden dark:bg-[#171717] dark:border-[#525252] border">
        <div className="w-full h-[500px] sm:h-[297px] shrink-0 relative overflow-hidden">
          <img
            src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
            alt=""
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
          <Badge
            variant="outline"
            className="absolute top-3 left-3 bg-[#00000099] text-white "
          >
            HALL {movie.hall?.toUpperCase()}
          </Badge>
        </div>
        <div className="mx-3 mt-3 mb-4 flex flex-col h-[100px] justify-between">
          <div className="w-full h-[48px] text-[#0A0A0A] text-[16px] font-semibold overflow-hidden dark:text-[#FAFAFA]">
            {movie.title}
          </div>
          <div className="w-full mt-1 text-[#737373] text-[12px] font-normal dark:text-[#A1A1A1]">
            {movieGenres}
          </div>
          <div className="flex flex-row items-center gap-1.5 ">
            <Clock size={10} className="text-[#737373] dark:text-[#A1A1A1]" />
            <div className="w-full text-[#737373] text-[11px] font-normal dark:text-[#A1A1A1]">
              Daily · {movie.time}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
