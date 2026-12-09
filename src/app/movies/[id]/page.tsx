import { Header } from "./components/Header";
import { FeaturedMovie } from "./components/FeaturedMovie";
import { getMovieById } from "@/src/app/libs/tmdb";



export default async function MovieDetail({params}: {params: Promise<{ id: string }>;}) {

  const { id } = await params;

  const movie = await getMovieById(id);

  console.log(movie)

  return (
    <div>
      <Header />
      <FeaturedMovie />
    </div>
  );
}