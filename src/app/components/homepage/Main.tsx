
import { FeaturedMovie } from "@/src/app/components/homepage/FeaturedMovie";
import { MovieSection } from "@/src/app/components/homepage/MovieSection";

type Props = {
  movies: Movie[];
  featuredMovie: MovieDetails | null;
};

export const Main = ({ movies, featuredMovie }: Props) => {
  return (
    <main className="sm:px-0 md:px-8 lg:px-12 xl:px-16 mx-auto max-w-[90rem] w-full">
      {featuredMovie && <FeaturedMovie movie={featuredMovie} />}

      <MovieSection movies={movies} />
    </main>
  );
};
