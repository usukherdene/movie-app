
import { put, list, get } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";

type SeatData = {
  movieId: string;
  date: string;
  time: string;
  hall: string;
  seats: string[];
};

const getFilePath = (data: Omit<SeatData, "seats">) => {
  return `suudal/${data.movieId}_${data.date}_${data.time.replace(":", "-")}_${data.hall}.json`;
};

// Read reserved seats from private Blob
const getReservedSeats = async (
  pathname: string
): Promise<string[]> => {
  const { blobs } = await list({
    prefix: pathname,
  });

  const blob = blobs.find(
    (item) => item.pathname === pathname
  );

  if (!blob) {
    return [];
  }

  const result = await get(pathname, {
    access: "private",
  });

  if (!result || !result.stream) {
    throw new Error("Failed to read reserved seats");
  }

  const text = await new Response(result.stream).text();
  const data: SeatData = JSON.parse(text);

  return data.seats;
};

// GET reserved seats
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const movieId = searchParams.get("movieId");
    const date = searchParams.get("date");
    const time = searchParams.get("time");
    const hall = searchParams.get("hall");

    if (!movieId || !date || !time || !hall) {
      return NextResponse.json(
        { error: "Missing parameters" },
        { status: 400 }
      );
    }

    const pathname = getFilePath({
      movieId,
      date,
      time,
      hall,
    });

    const seats = await getReservedSeats(pathname);

    return NextResponse.json({ seats });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : String(error);

    console.error("GET seats error:", error);

    return NextResponse.json(
      {
        error: "Failed to fetch seats",
        details: message,
      },
      { status: 500 }
    );
  }
}

// POST reserve seats
export async function POST(request: NextRequest) {
  try {
    const data: SeatData = await request.json();

    const { movieId, date, time, hall, seats } = data;

    if (
      !movieId ||
      !date ||
      !time ||
      !hall ||
      !Array.isArray(seats) ||
      seats.length === 0 ||
      !seats.every((seat) => typeof seat === "string")
    ) {
      return NextResponse.json(
        { error: "Invalid booking data" },
        { status: 400 }
      );
    }

    const pathname = getFilePath({
      movieId,
      date,
      time,
      hall,
    });

    // Get existing reserved seats
    const reservedSeats = await getReservedSeats(pathname);

    // Check whether selected seats are already reserved
    const alreadyReserved = seats.filter((seat) =>
      reservedSeats.includes(seat)
    );

    if (alreadyReserved.length > 0) {
      return NextResponse.json(
        {
          error: "Some seats are already reserved",
          reservedSeats: alreadyReserved,
        },
        { status: 409 }
      );
    }

    // Save updated reserved seats
    const updatedSeats = [
      ...reservedSeats,
      ...seats,
    ];

    await put(
      pathname,
      JSON.stringify({
        movieId,
        date,
        time,
        hall,
        seats: updatedSeats,
      }),
      {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json",
      }
    );

    return NextResponse.json({
      success: true,
      seats: updatedSeats,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : String(error);

    console.error("POST seats error:", error);

    return NextResponse.json(
      {
        error: "Failed to save seats",
        details: message,
      },
      { status: 500 }
    );
  }
}
