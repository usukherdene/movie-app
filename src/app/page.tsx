"use server";

import { Main } from "@/src/app/components/homepage/Main";
import Header from "@/src/app/components/homepage/Header";
import { getNowPlayingMovies } from "./libs/tmdb";

const HomePage = async () => {
  const movies = await getNowPlayingMovies();

  console.log(movies);
  return (
    <div>
      <Header />
      <Main movies={movies} />
    </div>
  );
};

export default HomePage;
