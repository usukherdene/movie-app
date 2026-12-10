import { ArrowLeft, Star, Clock, Calendar } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { GENRES } from "@/src/app/components/constants/genres";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import Link from "next/link";



type Props = {
  movie: MovieDetails;
};



export const FeaturedMovie = ({movie,}: Props) => {

  const movieGenres = movie.genres.map((genre) => GENRES[genre.id]).join(" · ");

  const starring = movie.credits.cast.slice(0, 5).map((cast) => [cast.name]).join(" · ");

  const trailer = movie.videos.results.find((video)=> video.site === "YouTube" && video.type === "Trailer")
  
  return (
    <div className="relative mx-auto w-full max-h-[502px] sm:h-[521px]">
      <div className="absolute inset-0 z-10">
        <img
          src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path}`}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,9,11,0.3)_0%,rgba(9,9,11,0.85)_55%,#09090B_100%)]"/>
      </div>
  <div className="absolute inset-0 mx-auto w-full max-w-[80rem] z-20 px-8 sm:px-5 py-10 flex flex-col gap-8">
    <Link href="/" className="w-[118px] h-[16px] flex items-center gap-2 text-[#9F9FA9]">
      <ArrowLeft size={16} />
      <div className="text-white text-[12px] font-normal">
        Back to movies
      </div>
    </Link>
    <div className="w-full h-[332px] flex items-end gap-10">
      <div className="w-[176px] h-[264px] shrink-0 rounded-[14px] overflow-hidden">
        <img src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} alt="" />
      </div>

      <div className="max-w-[872px] w-full h-full flex flex-col justify-around">
        <Badge
            variant="outline"
            //   key={item}
            className={`px-3 cursor-pointer bg-[#00000099] border border-[#FFFFFF33] text-[10px] text-white font-semibold h-[20px]`}>HALL A
        </Badge>
        <div className="text-white text-[60px] font-black max-h-[110px] leading-[60px]">{movie.title}</div>
        <div className="h-[16px] w-full flex items-center gap-3">
            <div className="w-[16px] h-[16px] text-[#E7E5E4] flex items-center justify-center"><Star size={12}/></div>
            <div className="text-[#E7E5E4] text-[12px] font-normal">{movie.vote_average.toFixed(1)}</div>
            <div className="text-[12px] text-[#52525C] font-normal">|</div>
            <div className="w-[16px] h-[16px] text-[#D4D4D8] flex items-center justify-center"><Clock size={12}/></div>
            <div className="text-[#D4D4D8] text-[12px] font-normal">{movie.runtime} min</div>
            <div className="text-[12px] text-[#52525C] font-normal">|</div>
            <div className="text-[#D4D4D8] text-[12px] font-normal">{movieGenres}</div>
        </div>
        <div className="h-[56px] leading-[18px] text-[14px] text-[#D4D4D8] font-normal">{movie.overview}</div>
        <div className="h-[16px] w-full flex gap-1 mt-2">
            <div className="text-[12px] text-[#E4E4E7] font-semibold">Starring</div>
            <div className="text-[12px] text-[#9F9FA9] font-normal">{starring}</div>
        </div>
        {trailer && (

        <Dialog>
          <DialogTrigger>
            <div className="w-[128px] h-[32px] bg-[#FFFFFF0D] rounded-[10px] border border-[#FFFFFF33] text-white flex items-center justify-between px-[10px]">
            <Calendar size={16}/>
            <div className="text-[14px] text-white font-medium">Watch trailer</div>
        </div>
          </DialogTrigger>
            <DialogContent className="!w-[900px] !max-w-[900px] h-[550px]">
              <DialogHeader>
                <DialogTitle>{movie.title} · Official trailer</DialogTitle>
                  <DialogDescription>
                  <iframe
                    className="aspect-video w-full rounded-lg h-full"
                    src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(trailer.key)}`}
                    title={`${movie.title} trailer`}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen/>
                  </DialogDescription>
              </DialogHeader>
            </DialogContent>
        </Dialog>
        )}
      </div>
    </div>
  </div>
</div>
  )
}
