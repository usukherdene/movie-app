"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, BookingValues } from "@/src/lib/schema";
import { useState } from "react";
import { useRouter } from "next/navigation";

type DialogSectionProps = {
  movie: MovieDetails;
  selectedSeats: string[];
  selectedDate: Date;
  totalPrice: number;
  onBookingSuccess?: () => void | Promise<void>;
};

export const DialogSection = ({
  movie,
  selectedSeats,
  selectedDate,
  totalPrice,
  onBookingSuccess,
}: DialogSectionProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const form = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: "",
      phone: "",
    },
  });

const onSubmit = async (data: BookingValues) => {
  try {
    setIsSubmitting(true);
    form.clearErrors("root");

    const response = await fetch("/api/seats", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        movieId: String(movie.id),
        title: movie.title,
        posterPath: String(movie.poster_path ?? ""),
        date: format(selectedDate, "yyyy-MM-dd"),
        time: String(movie.time ?? ""),
        hall: String(movie.hall ?? ""),
        seats: selectedSeats,
        fullName: data.fullName,
        phone: data.phone,
        totalPrice,
      }),
    });

    const result = await response.json();

    if (response.status === 409) {
      await onBookingSuccess?.();

      form.setError("root", {
        message: `Already reserved: ${(result.reservedSeats ?? []).join(", ")}`,
      });

      return;
    }

    if (!response.ok) {
      throw new Error(result.details || result.error || "Failed to save booking");
    }

    if (!result.ticketId) {
      throw new Error("Ticket ID was not returned");
    }

    await onBookingSuccess?.();

    const params = new URLSearchParams({
      ticketId: result.ticketId,
      title: movie.title,
      posterPath: String(movie.poster_path ?? ""),
      fullName: data.fullName,
      phone: data.phone,
      date: format(selectedDate, "yyyy-MM-dd"),
      time: String(movie.time ?? ""),
      hall: String(movie.hall ?? ""),
      seats: selectedSeats.join(","),
      totalPrice: String(totalPrice),
    });

    form.reset();
    router.push(`/tickets/${movie.id}?${params.toString()}`);
  } catch (error) {
    console.error("Booking error:", error);

    form.setError("root", {
      message:
        error instanceof Error ? error.message : "Something went wrong",
    });
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <Dialog>
      <DialogTrigger
        disabled={selectedSeats.length === 0}
        className="h-[48px] w-full rounded-[10px] bg-[#171717] dark:bg-[#F5F5F5] border border-black dark:border-[#F5F5F5] text-[14px] text-[#FAFAFA] dark:text-[#171717] font-medium flex items-center justify-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continue
        <ArrowRight size={16} />
      </DialogTrigger>

      <DialogContent className="w-[calc(100%-32px)] sm:!w-[512px] !max-w-[512px] max-h-[90dvh] overflow-y-auto flex flex-col gap-4 p-4 sm:p-6 dark:bg-[#181818] dark:border-[#3F3F46]">
        <DialogHeader className="gap-2">
          <DialogTitle className="text-[#0A0A0A] dark:text-[#FAFAFA] text-xl sm:text-[24px] font-medium">
            You’re almost there.
          </DialogTitle>

          <div className="text-[13px] sm:text-[14px] text-[#737373] dark:text-[#A1A1AA] font-normal">
            Add your details to reserve these seats. No payment is collected in
            this step.
          </div>
        </DialogHeader>

        <Card className="w-full min-w-0 dark:bg-[#181818] dark:border-[#3F3F46]">
          <CardHeader className="p-4 sm:p-6">
            <CardTitle className="text-base sm:text-lg break-words dark:text-[#FAFAFA]">
              {movie.title}
            </CardTitle>

            <CardDescription className="flex flex-wrap gap-x-1 gap-y-1 text-[12px] text-[#737373] dark:text-[#A1A1AA] font-normal">
              <p>{format(selectedDate, "EEE, MMM d, yyyy")}</p>
              <p>·</p>
              <p>{movie.time}</p>
              <p>·</p>
              <p>Seats {selectedSeats.join(", ")}</p>
            </CardDescription>
          </CardHeader>

          <CardContent className="border-t border-t-[#E5E5E5] dark:border-t-[#3F3F46] flex justify-between items-center gap-2 pt-3 px-4 pb-4 sm:px-6 sm:pb-6">
            <p className="text-[14px] text-[#0A0A0A] dark:text-[#FAFAFA] font-normal">
              {selectedSeats.length} tickets
            </p>

            <p className="text-[14px] text-[#0A0A0A] dark:text-[#FAFAFA] font-bold whitespace-nowrap">
              ₮ {totalPrice.toLocaleString("en-US")}
            </p>
          </CardContent>
        </Card>

        <div className="w-full min-w-0 flex flex-col gap-4">
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="w-full flex flex-col gap-4"
          >
            <div className="flex flex-col gap-2">
              <div className="flex gap-1 text-[14px] text-[#0A0A0A] dark:text-[#FAFAFA] font-medium">
                Full name <span>*</span>
              </div>

              <Input
                className="h-[44px] w-full dark:bg-[#27272A] dark:border-[#3F3F46] dark:text-[#FAFAFA] dark:placeholder:text-[#A1A1AA]"
                placeholder="Your full name"
                {...form.register("fullName")}
              />

              {form.formState.errors.fullName && (
                <p className="text-[12px] text-red-500">
                  {form.formState.errors.fullName.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex gap-1 text-[14px] text-[#0A0A0A] dark:text-[#FAFAFA] font-medium">
                Phone number <span>*</span>
              </div>

              <Input
                className="h-[44px] w-full dark:bg-[#27272A] dark:border-[#3F3F46] dark:text-[#FAFAFA] dark:placeholder:text-[#A1A1AA]"
                placeholder="99112233"
                {...form.register("phone")}
              />

              {form.formState.errors.phone && (
                <p className="text-[12px] text-red-500">
                  {form.formState.errors.phone.message}
                </p>
              )}

              <div className="text-[12px] text-[#737373] dark:text-[#A1A1AA] font-normal">
                Enter your 8-digit phone number.
              </div>
            </div>

            {form.formState.errors.root && (
              <p className="text-[12px] text-red-500">
                {form.formState.errors.root.message}
              </p>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              variant="default"
              className="h-[48px] w-full dark:bg-[#F5F5F5] dark:text-[#171717] dark:hover:bg-[#E4E4E7]"
            >
              <ShieldCheck size={16} />
              {isSubmitting
                ? "Reserving your seats..."
                : `Confirm booking · ₮ ${totalPrice.toLocaleString("en-US")}`}
            </Button>
          </form>

          <div className="text-[12px] sm:text-[13px] text-[#737373] dark:text-[#A1A1AA] font-normal w-full text-center">
            Keep your ticket link private. Your QR code is your entry pass.
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
