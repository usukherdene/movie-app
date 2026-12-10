import { HALLS } from "@/src/app/components/constants/halls"


type BookingProps = {
  movie: MovieDetails;
};

export const BookSeats = ({movie}: BookingProps) => {

    const hallId = movie.hall;
    const hall = hallId && hallId in HALLS ? HALLS[hallId as keyof typeof HALLS] : undefined;

  return (
    <div>
    {Array.from({ length:hall.rows }, (_, index) => (
      <div key={index}>...</div>
    ))}
  </div>
  )
}
