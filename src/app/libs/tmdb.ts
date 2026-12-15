import { hallIds, SHOWTIMES } from "@/src/app/components/constants/halls";
import { cache } from "react";

export const requestMovieData = async <T>(path: string): Promise<T> => {
  const apiKey = process.env.TMDB_API_KEY;

  const url = `https://api.themoviedb.org/3/movie/${path}${path.includes("?") ? "&" : "?"}api_key=${apiKey}`;

  const response = await fetch(url, {
    next: { revalidate: 3600 },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.status_message || "Failed to fetch movies");
  }

  return result;
};

const getSlot = (index: number) => ({
  hall: hallIds[index % hallIds.length],
  time: SHOWTIMES[Math.floor(index / hallIds.length)],
});

export const getNowPlayingMovies = cache(async () => {
  const movies = await requestMovieData<{ results: Movie[] }>("now_playing");

  return movies.results.map((movie, index) => ({
    ...movie,
    ...getSlot(index),
  }));
});

export const getMovieById = cache(async (id: string) => {
  const movieDetails = await requestMovieData<MovieDetails>(
    `${id}?append_to_response=videos,credits`,
  );

  const movies = await getNowPlayingMovies();
  const currentMovie = movies.find((movie) => movie.id === Number(id));

  return {
    ...movieDetails,
    hall: currentMovie?.hall,
    time: currentMovie?.time,
  };
});
