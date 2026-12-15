import { Main } from "@/src/app/components/homepage/Main";
import { Header } from "@/src/app/movies/[id]/components/Header";
import { getNowPlayingMovies, getMovieById } from "./libs/tmdb";
import { Footer } from "./components/homepage/Footer";

const HomePage = async () => {
  const movies = await getNowPlayingMovies();

  const featuredMovie =
    movies.length > 0 ? await getMovieById(String(movies[0].id)) : null;

  return (
    <div>
      <Header />
      <Main movies={movies} featuredMovie={featuredMovie} />
      <Footer />
    </div>
  );
};

export default HomePage;
