import { FeaturedMovie } from "@/src/app/components/FeaturedMovie"
import { MovieSection } from "@/src/app/components/MovieSection"

type Props = {
  movies: Movie[];
};

export const Main = ({ movies }: { movies: Movie[] }) => {
  return (
    <main className="sm:px-0 md:px-8 lg:px-12 xl:px-16 mx-auto max-w-[80rem] w-full">
            <FeaturedMovie/>
            <MovieSection movies={movies}/>
    </main>
  )
}
