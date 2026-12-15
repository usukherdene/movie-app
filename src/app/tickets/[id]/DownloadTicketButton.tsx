"use client";

import { useState } from "react";
import { toPng } from "html-to-image";

export default function DownloadTicketButton() {
  const [isSaving, setIsSaving] = useState(false);

  const handleDownload = async () => {
    const ticket = document.getElementById("ticket-card");
    if (!ticket) return;

    setIsSaving(true);

    try {
      await document.fonts.ready;

      const isDark = document.documentElement.classList.contains("dark");
      const hadDarkClass = ticket.classList.contains("dark");

      if (isDark && !hadDarkClass) ticket.classList.add("dark");

      const image = await toPng(ticket, {
        cacheBust: true,
        pixelRatio: 3,
        width: ticket.offsetWidth,
        height: ticket.scrollHeight,
        style: {
          height: `${ticket.scrollHeight}px`,
          overflow: "visible",
        },
      });

      if (isDark && !hadDarkClass) ticket.classList.remove("dark");

      const link = document.createElement("a");
      link.download = "movie-ticket.png";
      link.href = image;
      link.click();
    } catch (error) {
      console.error("Ticket PNG download failed:", error);
      alert("Ticket зургийг хадгалж чадсангүй.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={isSaving}
      className="w-full rounded-xl bg-black px-5 py-3 font-medium text-white disabled:opacity-60 dark:bg-white dark:text-black"
    >
      {isSaving ? "Saving..." : "↓ Download ticket"}
    </button>
  );
}
