export type Ticket = {
  bookingId: string;
  qrCode: string;
  imageUrl: string;
  status: "valid" | "used" | "invalid";
};