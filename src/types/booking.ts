export type Booking = {
  id: string;
  movieId: string;
  movieTitle: string;
  moviePoster: string;
  date: string;
  time: string;
  hall: string;
  seats: string[];
  totalPrice: number;
  customerName: string;
  phoneNumber: string;
  status: "valid" | "used";
  createdAt: string;
};

export type ReservedSeats = {
  movieId: string;
  date: string;
  time: string;
  hall: string;
  seats: string[];
};