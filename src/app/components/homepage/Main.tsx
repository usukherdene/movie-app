import { FeaturedMovie } from "@/src/app/components/homepage/FeaturedMovie";
import { MovieSection } from "@/src/app/components/homepage/MovieSection";


export const Main = ({ movies }: { movies: Movie[] }) => {
  return (
    <main className="sm:px-0 md:px-8 lg:px-12 xl:px-16 mx-auto max-w-[90rem] w-full">
      <FeaturedMovie movies={movies}/>
      <MovieSection movies={movies} />
    </main>
  );
};
