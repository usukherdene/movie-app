import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ArrowRight, ShieldCheck } from "lucide-react";
import { addDays, format, isSameDay, isToday, isTomorrow } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, BookingValues } from "@/src/lib/schema"; 


type DialogSectionProps = {
  movie: MovieDetails;
  selectedSeats: string[];
  selectedDate: Date;
  totalPrice: number;
};

export const DialogSection = ({
  movie,
  selectedSeats,
  selectedDate,
  totalPrice,
}: DialogSectionProps) => {

    const form = useForm<BookingValues>({
        resolver: zodResolver(bookingSchema),
        defaultValues: {
            fullName: "",
            phone: "",
        },
    });

    const onSubmit = (data: BookingValues) => {
        console.log(data);
    };

  return (
    <Dialog>
          <DialogTrigger
            disabled={selectedSeats.length === 0}
            className="h-[48px] w-full rounded-[10px] bg-[#171717] border border-black text-[14px] text-[#FAFAFA] font-medium flex items-center justify-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
            <ArrowRight size={16} />
          </DialogTrigger>

          <DialogContent className="!w-[512px] !max-w-[512px] !h-[541px] !max-h-none overflow-hidden flex flex-col gap-4">
            <DialogHeader>
              <DialogTitle className={`text-[#0A0A0A] text-[24px] font-medium`}>You’re almost there.</DialogTitle>
              <div className="h-fit text-[14px] text-[#737373] font-normal">Add your details to reserve these seats. No payment is collected in this</div>
            </DialogHeader>
            <Card>
              <CardHeader>
                <CardTitle>{movie.title}</CardTitle>
                <CardDescription className="flex gap-1 text-[12px] text-[#737373] font-normal">
                    <p>{format(selectedDate, "EEE, MMM d, yyyy")}</p> ·<p>{movie.time}</p> ·<p>Seats {selectedSeats}</p>
                </CardDescription>
              </CardHeader>
              <CardContent className="border-t border-t-[#E5E5E5] flex justify-between pt-3">
                <p className="flex items-center justify-center m-0 text-[14px] text-[#0A0A0A] font-normal">{selectedSeats.length} tickets</p>
                <p className="text-[14px] text-[#0A0A0A] font-bold">₮ {totalPrice}</p>
              </CardContent>
            </Card>
            <div className="w-[480px] h-[274px] flex flex-col gap-4">
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <div className="flex gap-2 text-[14px] text-[#0A0A0A] font-medium">Full name <p>*</p></div>
                        <Input
                            className="h-[44px]"
                            placeholder="Your full name"
                            {...form.register("fullName")}/>
                                {form.formState.errors.fullName && (
                                    <p className="text-[12px] text-red-500">
                                        {form.formState.errors.fullName.message}
                                    </p>)}
                    </div>
                    <div className="flex flex-col gap-2">
                        <div className="flex gap-2 text-[14px] text-[#0A0A0A] font-medium">Phone number <p>*</p></div>
                        <Input
                        className="h-[44px]"
                        placeholder="99112233"
                        {...form.register("phone")}/>
                            {form.formState.errors.phone && (
                                <p className="text-[12px] text-red-500">
                                    {form.formState.errors.phone.message}
                                </p>)}
                        <div className="text-[12px] text-[#737373] font-normal">Enter your 8-digit phone number.</div>
                    </div>
                    <Button type="submit" variant="default" className={`h-[48px]`}>
                        <ShieldCheck size={16}/>
                        Confirm booking · ₮ {totalPrice}
                    </Button>
                </form>
                <div className="text-[13px] text-[#737373] font-normal w-full flex justify-center">Keep your ticket link private. Your QR code is your entry pass.</div>
            </div>
          </DialogContent>
        </Dialog>
  )
}