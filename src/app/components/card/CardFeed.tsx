import { Card, type Movie } from "./Card";

type Props = {
  movies: Movie[];
};

export const CardFeed = ({ movies }: Props) => {
  return (
    <div className="grid grid-cols-4 gap-4">
      {movies.map((movie) => (
        <Card key={movie.id} movie={movie} />
      ))}
    </div>
  )
}
