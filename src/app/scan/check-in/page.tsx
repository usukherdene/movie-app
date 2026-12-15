"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Ticket = {
  movie?: string;
  movieTitle?: string;
  title?: string;
  date?: string;
  time?: string;
  hall?: string;
  seats?: string[] | string;
  fullName?: string;
  ticketHolder?: string;
  phone?: string;
  totalPrice?: number | string;
  price?: number | string;
};

export default function CheckInPage() {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [ready, setReady] = useState(false);
  const [pin, setPin] = useState("");
  const [checkedIn, setCheckedIn] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const savedTicket = sessionStorage.getItem("box-office-scanned-ticket");
      if (savedTicket) setTicket(JSON.parse(savedTicket) as Ticket);
    } catch {
      setTicket(null);
    } finally {
      setReady(true);
    }
  }, []);

  const handleCheckIn = () => {
    if (pin !== "1234") {
      setError("Incorrect staff PIN");
      return;
    }

    setError("");
    setCheckedIn(true);
  };

  if (!ready) {
    return <main className="min-h-screen bg-[#FAFAFA] dark:bg-[#09090B]" />;
  }

  if (!ticket) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAFAFA] px-4 text-[#171717] dark:bg-[#09090B] dark:text-[#FAFAFA]">
        <section className="w-full max-w-md rounded-2xl border border-[#E5E5E5] bg-white p-6 text-center dark:border-[#3F3F46] dark:bg-[#181818]">
          <h1 className="text-xl font-semibold">No ticket scanned</h1>
          <p className="mt-2 text-sm text-[#737373] dark:text-[#A1A1AA]">
            Scan a ticket QR code before checking it in.
          </p>
          <Link
            href="/scan"
            className="mt-5 inline-flex rounded-xl bg-[#171717] px-5 py-3 text-sm font-medium text-white dark:bg-white dark:text-[#171717]"
          >
            Back to scanner
          </Link>
        </section>
      </main>
    );
  }

  const movie = ticket.movieTitle || ticket.movie || ticket.title || "Movie";
  const seats = Array.isArray(ticket.seats)
    ? ticket.seats.join(", ")
    : ticket.seats || "—";
  const rawPrice = String(ticket.totalPrice ?? ticket.price ?? 0);
  const price = Number(rawPrice.replace(/[^\d.-]/g, ""));

  return (
    <main className="min-h-screen bg-[#FAFAFA] px-4 py-10 text-[#171717] dark:bg-[#09090B] dark:text-[#FAFAFA]">
      <div className="mx-auto w-full max-w-lg">
        <h1 className="text-2xl font-semibold">Ticket check-in</h1>

        <section className="mt-6 rounded-2xl border border-[#E5E5E5] bg-white p-6 dark:border-[#3F3F46] dark:bg-[#181818]">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#737373] dark:text-[#A1A1AA]">
            Box Office · Admit {Array.isArray(ticket.seats) ? ticket.seats.length : 1}
          </p>

          <h2 className="mt-4 text-xl font-semibold">{movie}</h2>
          <p className="mt-1 text-sm text-[#737373] dark:text-[#A1A1AA]">
            {ticket.date || "—"} · {ticket.time || "—"}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#E5E5E5] pt-5 dark:border-[#3F3F46]">
            <div>
              <p className="text-sm text-[#737373] dark:text-[#A1A1AA]">Hall</p>
              <p className="mt-1 font-medium">{ticket.hall || "—"}</p>
            </div>
            <div>
              <p className="text-sm text-[#737373] dark:text-[#A1A1AA]">Seats</p>
              <p className="mt-1 font-medium">{seats}</p>
            </div>
            <div>
              <p className="text-sm text-[#737373] dark:text-[#A1A1AA]">Ticket holder</p>
              <p className="mt-1 font-medium">
                {ticket.fullName || ticket.ticketHolder || "—"}
              </p>
            </div>
            <div>
              <p className="text-sm text-[#737373] dark:text-[#A1A1AA]">Phone</p>
              <p className="mt-1 font-medium">{ticket.phone || "—"}</p>
            </div>
          </div>

          <div className="mt-5 border-t border-[#E5E5E5] pt-4 dark:border-[#3F3F46]">
            <p className="text-sm text-[#737373] dark:text-[#A1A1AA]">Total</p>
            <p className="mt-1 font-semibold">
              ₮ {Number.isFinite(price) ? price.toLocaleString("en-US") : "—"}
            </p>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-[#E5E5E5] bg-white p-6 dark:border-[#3F3F46] dark:bg-[#181818]">
          <p className="font-semibold">Staff admission</p>
          <p className="mt-1 text-sm text-[#737373] dark:text-[#A1A1AA]">
            Checking in admits everyone on this ticket.
          </p>

          {checkedIn ? (
            <div className="mt-5 rounded-xl bg-green-100 p-4 font-semibold text-green-800 dark:bg-green-950 dark:text-green-300">
              Ticket checked in
            </div>
          ) : (
            <>
              <label
                htmlFor="staff-pin"
                className="mt-5 block text-sm font-medium"
              >
                Staff PIN
              </label>
              <input
                id="staff-pin"
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={pin}
                onChange={(event) => setPin(event.target.value.replace(/\D/g, ""))}
                placeholder="Enter PIN"
                className="mt-2 h-12 w-full rounded-xl border border-[#D4D4D8] bg-white px-4 outline-none focus:border-[#171717] dark:border-[#52525B] dark:bg-[#09090B] dark:focus:border-white"
              />

              {error && (
                <p className="mt-2 text-sm text-red-600">{error}</p>
              )}

              <button
                type="button"
                onClick={handleCheckIn}
                disabled={pin.length !== 4}
                className="mt-4 h-12 w-full rounded-xl bg-[#171717] font-medium text-white disabled:opacity-40 dark:bg-white dark:text-[#171717]"
              >
                Check in ticket
              </button>
            </>
          )}
        </section>
      </div>
    </main>
  );
}