export type Movie = {
  id: number;
  title: string;
  poster: string;
  rating: number;
  year: number;
};

type CardProps = {
  movie: Movie;
};

export const Card = ({ movie }: CardProps) => {
  return (
    <div>
      <img src={movie.poster} alt={movie.title} />
      <h2>{movie.title}</h2>
      <p>{movie.rating}</p>
      <p>{movie.year}</p>
    </div>
  )
}
