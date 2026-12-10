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
  runtime: number;
  genres: {
    id: number
  }[];
};

type MovieDetails = Omit<Movie, "hall" | "time"> & {
  hall?: string;
  time?: string;
  videos: {
    results: {
      key: string;
      name: string;
      site: string;
      type: string;
    }[];
  };
  credits: {
    cast: {
      id: number;
      name: string;
      character: string;
      profile_path: string | null;
    }[];
    crew: {
      id: number;
      name: string;
      job: string;
    }[];
  };
};