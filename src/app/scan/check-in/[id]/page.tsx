"use client";

import { Footer } from "../../../components/homepage/Footer";
import { Header } from "../../../movies/[id]/components/Header";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Ticket = {
  ticketId: string;
  title: string;
  posterPath?: string;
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

type CheckInState = "success" | "already-used" | null;

export default function CheckInPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [pin, setPin] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [checkInState, setCheckInState] = useState<CheckInState>(null);

  useEffect(() => {
    let active = true;

    const loadTicket = async () => {
      try {
        const response = await fetch(`/api/tickets/${encodeURIComponent(id)}`, {
          cache: "no-store",
        });
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Ticket not found");
        }

        const loadedTicket = result as Ticket;

        if (active) {
          setTicket(loadedTicket);

          if (loadedTicket.checkedIn) {
            setCheckInState("already-used");
          }
        }
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Ticket not found",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadTicket();

    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (checkInState !== "success") return;

    const timer = window.setTimeout(() => {
      router.replace("/scan");
    }, 800);

    return () => window.clearTimeout(timer);
  }, [checkInState, router]);

  const handleCheckIn = async () => {
    setSaving(true);
    setError("");

    try {
      const response = await fetch(`/api/tickets/${encodeURIComponent(id)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ pin }),
      });
      const result = await response.json();

      if (response.status === 409) {
        setCheckInState("already-used");
        return;
      }

      if (!response.ok) {
        throw new Error(result.error || "Check-in failed");
      }

      setTicket(result.ticket as Ticket);
      setPin("");
      setCheckInState("success");
    } catch (checkInError) {
      setError(
        checkInError instanceof Error
          ? checkInError.message
          : "Check-in failed",
      );
    } finally {
      setSaving(false);
    }
  };

  const formattedDate = (value: string) => {
    if (!value) return "—";

    const date = new Date(`${value}T00:00:00Z`);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  const phoneDigits = ticket?.phone?.replace(/\D/g, "") ?? "";
  const maskedPhone = phoneDigits
    ? `•••• ${phoneDigits.slice(-4)}`
    : "•••• ••••";

  return (
    <div className="min-h-screen bg-white text-[#0A0A0A] dark:bg-[#0A0A0A] dark:text-[#FAFAFA]">
      <Header />

      <main className="min-h-[calc(100vh-65px)] px-4 pb-12 pt-8">
        <section className="mx-auto w-full max-w-[352px]">
          <h1 className="text-[20px] font-semibold leading-6">
            Ticket check-in
          </h1>

          {loading ? (
            <div className="mt-[22px] h-[375px] animate-pulse rounded-[12px] bg-[#F5F5F5] dark:bg-[#171717]" />
          ) : ticket ? (
            <>
              <div className="mt-[22px] h-[375px] overflow-hidden rounded-[12px] border border-[#D6D3D1] bg-white dark:border-[#525252] dark:bg-[#171717]">
                <div className="flex h-9 items-center justify-between bg-[#171717] px-3 text-[12px] text-[#FAFAFA] dark:bg-[#E5E5E5] dark:text-[#171717]">
                  <span className="font-semibold">▣ Box Office</span>
                  <span>ADMIT {ticket.seats.length || 1}</span>
                </div>

                <div className="flex h-[152px] items-center gap-4 border-b border-[#E5E5E5] px-4 dark:border-[#FFFFFF1A]">
                  {ticket.posterPath ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w185${ticket.posterPath}`}
                      alt={ticket.title}
                      className="h-[120px] w-20 shrink-0 rounded-[4px] object-cover"
                    />
                  ) : (
                    <div className="h-[120px] w-20 shrink-0 rounded-[4px] bg-gradient-to-b from-[#171717] to-[#404040]" />
                  )}

                  <div className="min-w-0">
                    <p className="truncate text-[18px] font-semibold text-[#171717] dark:text-[#FAFAFA]">
                      {ticket.title}
                    </p>
                    <p className="mt-2 text-[14px] text-[#737373] dark:text-[#A1A1A1]">
                      {formattedDate(ticket.date)}
                    </p>
                  </div>
                </div>

                <div className="grid h-[65px] grid-cols-[92px_57px_1fr] items-center px-4">
                  <div>
                    <p className="text-[12px] text-[#737373] dark:text-[#A1A1A1]">
                      Showtime
                    </p>
                    <p className="mt-1 text-[18px] font-semibold">
                      {ticket.time || "—"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[12px] text-[#737373] dark:text-[#A1A1A1]">
                      Hall
                    </p>
                    <p className="mt-1 text-[18px] font-semibold">
                      {ticket.hall || "—"}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-[12px] text-[#737373] dark:text-[#A1A1A1]">
                      Seats
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {ticket.seats.map((seat) => (
                        <span
                          key={seat}
                          className="rounded-[4px] border border-[#D6D3D1] bg-[#F5F5F5] px-1.5 py-0.5 text-[14px] leading-4 dark:border-[#525252] dark:bg-[#262626]"
                        >
                          {seat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="h-[121px] bg-[#F5F5F580] px-4 py-1 dark:bg-[#26262680]">
                  <p className="text-[12px] text-[#737373] dark:text-[#A1A1A1]">
                    Ticket holder
                  </p>
                  <p className="mt-0.5 truncate text-[16px] font-semibold">
                    {ticket.fullName}
                  </p>
                  <p className="mt-0.5 text-[14px] tracking-wider text-[#737373] dark:text-[#A1A1A1]">
                    {maskedPhone}
                  </p>
                  <p className="mt-1 text-[14px] font-semibold">
                    Total&nbsp;&nbsp;&nbsp; ₮{" "}
                    {Number(ticket.totalPrice).toLocaleString("en-US")}
                  </p>
                  <p className="mt-1 truncate text-[11px] text-[#737373] dark:text-[#A1A1A1]">
                    {ticket.ticketId}
                  </p>
                </div>
              </div>

              <section
                className={`mt-6 rounded-[12px] ${
                  checkInState
                    ? "bg-white p-6 dark:bg-[#0A0A0A]"
                    : "min-h-[189px] border border-[#D6D3D1] p-5 dark:border-[#525252]"
                }`}
              >
                <h2 className="text-[18px] font-bold">Staff admission</h2>

                {checkInState ? (
                  <>
                    <div className="mt-3 flex h-[44px] items-center justify-center rounded-[8px] border border-[#E5E5E5] bg-white dark:border-[#383838] dark:bg-[#171717]">
                      <p className="text-[14px] font-semibold">
                        {checkInState === "success"
                          ? "Checked in"
                          : "Already checked in"}
                      </p>
                    </div>

                    <p className="mt-3 text-[14px] text-[#737373] dark:text-[#A1A1A1]">
                      {checkInState === "success"
                        ? "Returning to the scanner..."
                        : "This ticket has already been used."}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="text-[12px] text-[#737373] dark:text-[#A1A1A1]">
                        Awaiting check-in
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-[145px_1fr] items-end gap-2">
                      <div>
                        <label
                          htmlFor="staff-pin"
                          className="block text-[14px]"
                        >
                          Staff PIN
                        </label>
                        <input
                          id="staff-pin"
                          type="password"
                          inputMode="numeric"
                          maxLength={4}
                          value={pin}
                          onChange={(event) =>
                            setPin(event.target.value.replace(/\D/g, ""))
                          }
                          className="mt-2 h-12 w-full rounded-[6px] border border-[#D4D4D8] bg-white px-3 outline-none dark:border-[#525252] dark:bg-[#FFFFFF0D]"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={handleCheckIn}
                        disabled={pin.length !== 4 || saving}
                        className="h-12 rounded-[6px] bg-[#171717] px-2 text-[14px] font-semibold text-white disabled:opacity-50 dark:bg-[#E5E5E5] dark:text-[#171717]"
                      >
                        {saving ? "Checking..." : "Check in ticket"}
                      </button>
                    </div>

                    {error && (
                      <p className="mt-2 text-[12px] text-red-600 dark:text-red-400">
                        {error}
                      </p>
                    )}

                    <p className="mt-3 text-[12px] text-[#737373] dark:text-[#A1A1A1]">
                      Checking in admits everyone on this ticket.
                    </p>
                  </>
                )}
              </section>
            </>
          ) : (
            <p className="mt-6 text-sm text-red-600 dark:text-red-400">
              {error || "Ticket not found."}
            </p>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}