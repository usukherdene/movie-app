import { z } from "zod";

export const bookingSchema = z.object({
  fullName: z
    .string()
    .min(1, "Full name is required")
    .min(2, "Name must be at least 2 characters"),

  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^\d{8}$/, "Phone number must be 8 digits"),
});

export type BookingValues = z.infer<typeof bookingSchema>;
