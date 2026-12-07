"use server";

import { Main } from "@/src/app/components/homepage/Main";
import Header from "@/src/app/components/homepage/Header";
import { getNowPlayingMovies } from "./libs/tmdb";
import { Footer } from "./components/homepage/Footer";

const HomePage = async () => {
  const movies = await getNowPlayingMovies();

  console.log(movies);
  return (
    <div>
      <Header />
      <Main movies={movies} />
      <Footer />
    </div>
  );
};

export default HomePage;
