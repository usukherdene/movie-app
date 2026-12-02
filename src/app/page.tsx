"use server";

import { Main } from "@/src/app/components/Main"
import Header from "@/src/app/components/Header";
import { getNowPlayingMovies } from "./libs/tmdb";


const HomePage = async () => {
  const movies = await getNowPlayingMovies();

  console.log(movies)
  return (
    <div>
      <Header children={undefined}/>
      <Main/>
    </div>
  )
}

export default HomePage;