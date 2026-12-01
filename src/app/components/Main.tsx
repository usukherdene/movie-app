import { FeaturedMovie } from "@/src/app/components/FeaturedMovie"
import { MovieSection } from "@/src/app/components/MovieSection"

export const Main = () => {
  return (
    <main className="sm:px-0 md:px-8 lg:px-12 xl:px-16 mx-auto max-w-[80rem] w-full">
            <FeaturedMovie/>
            <MovieSection/>
    </main>
  )
}
