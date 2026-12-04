type Hall = {
  rows: number;
  columns: number;
  removed: string[];
  vipRows: string[];
  aislesAfter: number[];
};

type Movie = {
  id: number;
  genre_ids: number[];
  backdrop_path: string;
  title: string;
  hall: string;
  time: string;
  poster_path: string;
  vote_average: number;
  overview: string;
};
