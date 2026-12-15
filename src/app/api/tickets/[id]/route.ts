import { get, put } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";

type TicketRecord = {
  ticketId: string;
  movieId: string;
  title: string;
  posterPath: string;
  date: string;
  time: string;
  hall: string;
  seats: string[];
  fullName: string;
  phone: string;
  totalPrice: number;
  checkedIn: boolean;
  checkedInAt?: string;
};

type RouteContext = {
  params: Promise<{ id: string }>;
};

const isValidId = (id: string) => /^[a-f0-9-]{36}$/i.test(id);

const readTicket = async (id: string): Promise<TicketRecord | null> => {
  const result = await get(`tickets/${id}.json`, {
    access: "private",
  });

  if (!result?.stream) {
    return null;
  }

  const text = await new Response(result.stream).text();
  return JSON.parse(text) as TicketRecord;
};

export async function GET(
  _request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const { id } = await params;

    if (!isValidId(id)) {
      return NextResponse.json({ error: "Invalid ticket ID" }, { status: 400 });
    }

    const ticket = await readTicket(id);

    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
    }

    return NextResponse.json(ticket, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    return NextResponse.json(
      { error: "Failed to fetch ticket", details: message },
      { status: 500 },
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const { id } = await params;

    if (!isValidId(id)) {
      return NextResponse.json({ error: "Invalid ticket ID" }, { status: 400 });
    }

    const body = (await request.json()) as { pin?: string };

    if (body.pin !== "1234") {
      return NextResponse.json({ error: "Incorrect staff PIN" }, { status: 401 });
    }

    const ticket = await readTicket(id);

    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
    }

    if (ticket.checkedIn) {
      return NextResponse.json(
        { error: "This ticket was already checked in" },
        { status: 409 },
      );
    }

    const updatedTicket: TicketRecord = {
      ...ticket,
      checkedIn: true,
      checkedInAt: new Date().toISOString(),
    };

    await put(
      `tickets/${id}.json`,
      JSON.stringify(updatedTicket),
      {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json",
      },
    );

    return NextResponse.json({
      success: true,
      ticket: updatedTicket,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    return NextResponse.json(
      { error: "Failed to check in ticket", details: message },
      { status: 500 },
    );
  }
}