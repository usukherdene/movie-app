import { Star, Sofa, ArrowRight, Calendar } from "lucide-react";
import { GENRES } from "../constants/genres";
import Link from "next/link";

export const FeaturedMovie = ({ movies }: { movies: Movie[] }) => {

  const movieGenres = movies[0].genre_ids.map((genre) => GENRES[genre]).join(" · ");

  return (
    <div className="mx-auto relative overflow-hidden flex w-full max-w-[80rem] h-[506px]
        sm:mt-0 md:mt-0 lg:mt-6 xl:mt-6
        sm:rounded-[0px] md:rounded-[22px] lg:rounded-[22px] xl:rounded-[22px]">
      <div className="after:absolute after:inset-0
        after:bg-[linear-gradient(90deg,#0A0A0A_0%,rgba(23,23,23,0.7)_50%,rgba(23,23,23,0)_100%),linear-gradient(180deg,rgba(10,10,10,0)_0%,rgba(10,10,10,0)_50%,rgba(10,10,10,0.95)_100%)]">
        <img
          src={`https://image.tmdb.org/t/p/original/${movies[0].backdrop_path}`}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"/>
      </div>
      <div className="w-[708px] h-full absolute top-0 pl-16 pt-15 flex flex-col justify-end">
        <div className="flex items-center gap-2">
          <div className="w-[32px] h-[2px] bg-[#9F0712]"></div>
          <div className="font-semibold text-[12px] tracking-[1.2px] text-[#F5F5F4] leading-4">FEATURED SCREENING</div>
        </div>
        <div className="font-black text-[72px] text-white tracking-[-3.6px] leading-18 mt-6">{movies[0].title}</div>
        <div className="w-full mt-5 flex gap-3 items-center">
          <div className="w-[12px] h-[12px] flex items-center justify-center">
            <Star size={11} className="text-[#E7E5E4]"/>
          </div>
          <div className="text-white">{movies[0].vote_average.toFixed(1)}</div>
          <div className="text-[#52525C] text-[14px] font-normal">|</div>
          <div className="text-[#D4D4D8] text-[14px] font-normal">{movieGenres}</div>
        </div>
        <div className="text-[#D4D4D8] text-[14px] font-normal leading-[18px] w-[50%] mt-5">{movies[0].overview}</div>
        <div className="w-full h-[48px] flex gap-3 items-center mt-8 mb-16">
          <Link href={`/movies/${movies[0].id}`}>
          <div className="w-[174px] h-12 rounded-[10px] border border-black bg-[#82181A] flex items-center justify-center gap-1.5 transition-transform duration-1000 hover:bg-[#71050C] cursor-pointer">
            <Sofa size={16} className="text-white"/>
            <div className="text-white">Get tickets</div>
            <ArrowRight size={16} className="text-white"/>
          </div>
          </Link>
          <div className="w-[136px] h-[48px] rounded-[10px] border border-[#FFFFFF33] bg-[#FFFFFF0D] flex items-center justify-center gap-1.5 hover:bg-[#FFFFFF1A] cursor-pointer">
            <Calendar size={16} className="text-white"/>
            <div className="text-white text-[14px] font-medium">Browse lineup</div>
          </div>
        </div>
      </div>
    </div>
  )
}
