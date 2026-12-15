import { Header } from "../../movies/[id]/components/Header";
import { Footer } from "../../components/homepage/Footer";
import { QRCodeSVG } from "qrcode.react";
import DownloadTicketButton from "./DownloadTicketButton";

type TicketPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{
    title?: string;
    posterPath?: string;
    date?: string;
    time?: string;
    hall?: string;
    seats?: string;
    totalPrice?: string;
    phone?: string;
    fullName?: string;
    ticketId?: string;
  }>;
};

export default async function TicketPage({
  params,
  searchParams,
}: TicketPageProps) {
  const { id } = await params;
  const query = await searchParams;
  const seatList = query.seats?.split(",").filter(Boolean) ?? [];
  const price = Number(query.totalPrice ?? 0);
  if (!query.ticketId) {
  throw new Error("Ticket ID is missing");
}

const appUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

const qrValue = `${appUrl}/scan/check-in/${query.ticketId}`;

  return (
    <div>
      <Header />

      <main className="min-h-screen bg-white px-4 py-8 text-[#0A0A0A] dark:bg-[#090909] dark:text-[#FAFAFA]">
        <section className="mx-auto w-full max-w-[352px]">
          <h1 className="text-[20px] font-semibold leading-6 text-[#0A0A0A] dark:text-[#FAFAFA]">
            Booking confirmed
          </h1>

          <div id="ticket-card" className="mt-[22px] h-[587px] overflow-hidden rounded-[12px] border border-[#D6D3D1] bg-white dark:border-[#525252] dark:bg-[#171717]">
            <div className="flex h-9 items-center justify-between bg-[#171717] px-3 text-[#FAFAFA] dark:bg-[#E5E5E5] dark:text-[#171717]">
              <p className="text-[14px] font-semibold">▣ Box Office</p>
              <p className="text-[12px]">ADMIT {seatList.length || 1}</p>
            </div>

            <div className="flex h-[152px] items-center gap-4 border-b border-[#E5E5E5] px-4 dark:border-[#FFFFFF1A]">
              {query.posterPath ? (
                <img
                  src={`https://image.tmdb.org/t/p/w185${query.posterPath}`}
                  alt={query.title}
                  className="h-[120px] w-20 shrink-0 rounded-[4px] object-cover"
                />
              ) : (
                <div className="h-[120px] w-20 shrink-0 rounded-[4px] bg-gradient-to-b from-[#171717] to-[#404040]" />
              )}

              <div className="min-w-0">
                <p className="truncate text-[18px] font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">
                  {query.title}
                </p>
                <p className="mt-2 text-[14px] text-[#737373] dark:text-[#A1A1A1]">
                  {query.date
                    ? new Date(`${query.date}T00:00:00Z`).toLocaleDateString(
                        "en-US",
                        {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                          timeZone: "UTC",
                        },
                      )
                    : "—"}
                </p>
              </div>
            </div>

            <div className="grid h-[65px] grid-cols-[92px_57px_1fr] items-center px-4">
              <div>
                <p className="text-[12px] text-[#737373] dark:text-[#A1A1A1]">
                  Showtime
                </p>
                <p className="mt-1 text-[18px] font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">
                  {query.time || "—"}
                </p>
              </div>

              <div>
                <p className="text-[12px] text-[#737373] dark:text-[#A1A1A1]">
                  Hall
                </p>
                <p className="mt-1 text-[18px] font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">
                  {query.hall || "—"}
                </p>
              </div>

              <div>
                <p className="text-[12px] text-[#737373] dark:text-[#A1A1A1]">
                  Seats
                </p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {seatList.length > 0 ? (
                    seatList.map((seat) => (
                      <span
                        key={seat}
                        className="rounded-[4px] border border-[#D6D3D1] bg-[#F5F5F5] px-1.5 py-0.5 text-[14px] leading-4 text-[#0A0A0A] dark:border-[#525252] dark:bg-[#262626] dark:text-[#FAFAFA]"
                      >
                        {seat}
                      </span>
                    ))
                  ) : (
                    <span className="text-[14px]">—</span>
                  )}
                </div>
              </div>
            </div>

            <div className="h-[121px] bg-[#F5F5F580] px-4 py-1 dark:bg-[#26262680]">
              <p className="text-[12px] text-[#737373] dark:text-[#A1A1A1]">
                Ticket holder
              </p>
              <p className="mt-0.5 text-[16px] font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">
                {query.fullName || "Sample Guest"}
              </p>
              <p className="mt-0.5 text-[14px] tracking-wider text-[#737373] dark:text-[#A1A1A1]">
                {query.phone ? `•••• ${query.phone.slice(-4)}` : "•••• ••••"}
              </p>
              <p className="mt-1 text-[14px] font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">
                Total&nbsp;&nbsp;&nbsp; ₮ {price.toLocaleString("en-US")}
              </p>
              <p className="mt-1 text-[12px] text-[#737373] dark:text-[#A1A1A1]">
                SAMPLE_TICKET_PREVIEW1
              </p>
            </div>

            <div className="flex h-[220px] flex-col items-center pt-[9px]">
              <div className="flex h-[164px] w-[164px] items-center justify-center bg-white">
                <QRCodeSVG
                  value={qrValue}
                  size={164}
                  level="M"
                  includeMargin
                  aria-label="Ticket QR code"
                />
              </div>
              <p className="mt-[9px] text-[12px] font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">
                Scan at the entrance
              </p>
            </div>
          </div>

          <p className="mt-4 text-[14px] font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">
            Save your ticket before you leave.
          </p>

          <p className="mt-1 text-[14px] leading-[18px] text-[#737373] dark:text-[#A1A1A1]">
            Download it or take a screenshot with the QR code visible.
          </p>

          <div className="mt-6 flex gap-2">
            <DownloadTicketButton />

            <button
              type="button"
              className="h-12 w-[97px] rounded-[7px] border border-[#D6D3D1] bg-white text-[14px] font-semibold text-[#0A0A0A] dark:border-[#525252] dark:bg-[#FFFFFF0D] dark:text-[#FAFAFA]"
            >
              Share
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
