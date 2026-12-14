import { Header } from "./components/Header";
import { FeaturedMovie } from "./components/FeaturedMovie";
import { getMovieById } from "@/src/app/libs/tmdb";
import { Booking } from "./components/Booking";

export const instant = false;

export default async function MovieDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const movie = await getMovieById(id);

  return (
    <main className="w-full min-h-screen overflow-x-clip">
      <Header />
      <FeaturedMovie movie={movie} />
      <Booking movie={movie} />
    </main>
  );
}
