import { Armchair, ArrowRight, ShieldCheck } from "lucide-react";
import { addDays, format, isSameDay, isToday, isTomorrow } from "date-fns";
import { HALLS } from "@/src/app/components/constants/halls";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

type TimeProps = {
  selected: boolean;
  movie: MovieDetails;
  selectedDate: Date;
  selectedSeats: string[];
};

export const BookingCard = ({ selected, movie, selectedDate, selectedSeats }: TimeProps) => {
  const hall = movie.hall ? HALLS[movie.hall as keyof typeof HALLS] : undefined;

  const totalPrice = selectedSeats.reduce((total, seat) => {
    const row = seat.match(/^[A-Z]+/)?.[0];
    const isVIP = hall?.vipRows.includes(row ?? "");

    return total + (isVIP ? 40000 : 20000);
  }, 0);

  return (
    <div className="w-[340px] h-fit p-6 border border-[#E5E5E5] rounded-[18px]">
      <div className="w-full h-full flex flex-col gap-5">
        <div className="h-[20px] w-full flex gap-2">
          <div className="text-[#FB2C36] w-[20px] h-[20px] flex items-center justify-center">
            <Armchair size={18} />
          </div>
          <div className="text-[14px] text-[#0A0A0A] font-semibold">Your selection</div>
        </div>
        <div className="h-[20px] w-full text-[14px] text-[#737373] font-normal">
          <div className="flex gap-1">
            <p>{format(selectedDate, "EEE, MMM d, yyyy")}</p> ·<p>{movie.time}</p> ·<p>Hall {movie.hall}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {selectedSeats.map((seat) => {
            const row = seat.match(/^[A-Z]+/)?.[0];
            const isVIP = hall?.vipRows.includes(row ?? "");

            return (
              <div key={seat} className="h-[34px] w-[100px] flex items-center justify-center border border-[#171717] rounded-[10px] text-[12px] text-[#171717]">
                {seat} · ₮ {isVIP ? "40,000" : "20,000"}
              </div>
            );
          })}
        </div>
        <div className="h-[49px] w-full border-t border-t-[#E5E5E5] flex justify-between items-end">
          <p className="text-[14px] text-[#737373] font-normal mb-[6px]">{selectedSeats.length} seats</p>
          <p className="text-[24px] text-[#0A0A0A] font-bold">₮ {totalPrice.toLocaleString("en-US")}</p>
        </div>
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
                <div className="flex flex-col gap-2">
                    <div className="flex gap-2 text-[14px] text-[#0A0A0A] font-medium">Full name <p>*</p></div>
                    <Input className="h-[44px]" placeholder="Your full name"/>
                </div>
                <div className="flex flex-col gap-2">
                    <div className="flex gap-2 text-[14px] text-[#0A0A0A] font-medium">Phone number <p>*</p></div>
                    <Input className="h-[44px]" placeholder="99112233"/>
                    <div className="text-[12px] text-[#737373] font-normal">Enter your 8-digit phone number.</div>
                </div>
                <Button variant="default" className={`h-[48px]`}>
                    <ShieldCheck size={16}/>
                    Confirm booking · ₮ {totalPrice}
                </Button>
                <div className="text-[13px] text-[#737373] font-normal w-full flex justify-center">Keep your ticket link private. Your QR code is your entry pass.</div>
            </div>
          </DialogContent>
        </Dialog>
        <div className="text-[10px] text-[#737373] font-normal h-[15px] w-full">Seats are reserved when you confirm your booking.</div>
      </div>
    </div>
  );
};
