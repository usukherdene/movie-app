import { put, list, get } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";

type SeatData = {
  movieId: string;
  date: string;
  time: string;
  hall: string;
  seats: string[];
};

type BookingData = SeatData & {
  title: string;
  posterPath: string;
  fullName: string;
  phone: string;
  totalPrice: number;
};

const getFilePath = (data: Omit<SeatData, "seats">) => {
  return `suudal/${data.movieId}_${data.date}_${data.time.replace(":", "-")}_${data.hall}.json`;
};

const getReservedSeats = async (pathname: string): Promise<string[]> => {
  const { blobs } = await list({
    prefix: pathname,
  });

  const blob = blobs.find((item) => item.pathname === pathname);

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
        { status: 400 },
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
    const message = error instanceof Error ? error.message : String(error);

    console.error("GET seats error:", error);

    return NextResponse.json(
      {
        error: "Failed to fetch seats",
        details: message,
      },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const data: BookingData = await request.json();

    const {
      movieId,
      title,
      posterPath,
      date,
      time,
      hall,
      seats,
      fullName,
      phone,
      totalPrice,
    } = data;

    if (
      !movieId ||
      !title ||
      !date ||
      !time ||
      !hall ||
      !fullName ||
      !phone ||
      !Array.isArray(seats) ||
      seats.length === 0 ||
      !seats.every((seat) => typeof seat === "string") ||
      !Number.isFinite(totalPrice)
    ) {
      return NextResponse.json(
        { error: "Invalid booking data" },
        { status: 400 },
      );
    }

    const pathname = getFilePath({ movieId, date, time, hall });
    const reservedSeats = await getReservedSeats(pathname);

    const alreadyReserved = seats.filter((seat) =>
      reservedSeats.includes(seat),
    );

    if (alreadyReserved.length > 0) {
      return NextResponse.json(
        {
          error: "Some seats are already reserved",
          reservedSeats: alreadyReserved,
        },
        { status: 409 },
      );
    }

    const ticketId = randomUUID();

    const ticket = {
      ticketId,
      movieId,
      title,
      posterPath,
      date,
      time,
      hall,
      seats,
      fullName,
      phone,
      totalPrice,
      checkedIn: false,
    };

    await put(
      `tickets/${ticketId}.json`,
      JSON.stringify(ticket),
      {
        access: "private",
        addRandomSuffix: false,
        contentType: "application/json",
      },
    );

    const updatedSeats = [...reservedSeats, ...seats];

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
      },
    );

    return NextResponse.json({
      success: true,
      seats: updatedSeats,
      ticketId,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    console.error("POST seats error:", error);

    return NextResponse.json(
      {
        error: "Failed to save booking",
        details: message,
      },
      { status: 500 },
    );
  }
}
