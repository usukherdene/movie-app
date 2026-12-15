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
} from "@/components/ui/dialog";
import Link from "next/link";

type Props = {
  movie: MovieDetails;
};

export const FeaturedMovie = ({ movie }: Props) => {
  const movieGenres = movie.genres.map((genre) => GENRES[genre.id]).join(" · ");

  const starring = movie.credits.cast
    .slice(0, 5)
    .map((cast) => cast.name)
    .join(" · ");

  const trailer = movie.videos.results.find(
    (video) => video.site === "YouTube" && video.type === "Trailer",
  );

  return (
    <div className="relative mx-auto w-full min-h-[600px] sm:min-h-[521px]">
      <div className="absolute inset-0 z-0">
        <img
          src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path}`}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,9,11,0.3)_0%,rgba(9,9,11,0.85)_55%,#09090B_100%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-[80rem] z-10 px-4 sm:px-5 md:px-8 py-8 sm:py-10 flex flex-col gap-6 sm:gap-8">
        <Link
          href="/"
          className="w-fit h-[16px] flex items-center gap-2 text-[#9F9FA9] dark:text-[#A1A1AA]"
        >
          <ArrowLeft size={16} />
          <div className="text-white text-[12px] font-normal">
            Back to movies
          </div>
        </Link>

        <div className="w-full flex flex-col sm:flex-row items-start sm:items-end gap-5 sm:gap-8 lg:gap-10">
          <div className="w-[100px] h-[150px] sm:w-[140px] sm:h-[210px] lg:w-[176px] lg:h-[264px] shrink-0 rounded-[14px] overflow-hidden">
            <img
              src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          <div className="max-w-[872px] w-full min-w-0 flex flex-col gap-3 sm:gap-4">
            <Badge
              variant="outline"
              className="px-3 cursor-pointer bg-[#00000099] border border-[#FFFFFF33] text-[10px] text-white font-semibold h-[20px] w-fit"
            >
              HALL {movie.hall}
            </Badge>

            <div className="text-white text-[30px] sm:text-[40px] lg:text-[60px] font-black leading-tight break-words">
              {movie.title}
            </div>

            <div className="w-full flex flex-wrap items-center gap-2 sm:gap-3">
              <Star size={12} className="text-[#E7E5E4] shrink-0" />
              <div className="text-[#E7E5E4] text-[12px]">
                {movie.vote_average.toFixed(1)}
              </div>

              <div className="text-[12px] text-[#52525C]">|</div>

              <Clock size={12} className="text-[#D4D4D8] shrink-0" />
              <div className="text-[#D4D4D8] text-[12px]">
                {movie.runtime} min
              </div>

              <div className="text-[12px] text-[#52525C]">|</div>

              <div className="text-[#D4D4D8] text-[12px]">{movieGenres}</div>
            </div>

            <div className="text-[13px] sm:text-[14px] leading-[20px] text-[#D4D4D8]">
              {movie.overview}
            </div>

            <div className="w-full flex flex-wrap gap-1">
              <div className="text-[12px] text-[#E4E4E7] font-semibold shrink-0">
                Starring
              </div>
              <div className="text-[12px] text-[#9F9FA9] font-normal">
                {starring}
              </div>
            </div>

            {trailer && (
              <Dialog>
                <DialogTrigger>
                  <div className="w-[128px] h-[32px] bg-[#FFFFFF0D] dark:bg-[#27272A] rounded-[10px] border border-[#FFFFFF33] dark:border-[#3F3F46] text-white flex items-center justify-between px-[10px]">
                    <Calendar size={16} />
                    <div className="text-[14px] text-white font-medium">
                      Watch trailer
                    </div>
                  </div>
                </DialogTrigger>

                <DialogContent className="w-[calc(100%-2rem)] sm:!max-w-[900px] p-4 sm:p-6 dark:bg-[#181818] dark:border-[#3F3F46]">
                  <DialogHeader>
                    <DialogTitle className="dark:text-[#FAFAFA]">
                      {movie.title} · Official trailer
                    </DialogTitle>
                    <DialogDescription className="dark:text-[#A1A1AA]">
                      Watch the official movie trailer.
                    </DialogDescription>
                  </DialogHeader>

                  <div className="w-full aspect-video">
                    <iframe
                      className="w-full h-full rounded-lg"
                      src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(trailer.key)}`}
                      title={`${movie.title} trailer`}
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
