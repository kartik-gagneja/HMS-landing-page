import { z } from "zod";

const enquiryTypes = [
  "Product enquiry",
  "Request a demo",
  "Pricing",
  "Technical support",
  "Other",
];
const phoneRegex = /^\+?(?:\d|\(\d+\))(?:[ .-]?(?:\d|\(\d+\)))*$/;

export const enquirySchema = z.object({
  hotelName: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .refine((v) => !/[\x00-\x1f\x7f]/.test(v)),
  type: z.enum(enquiryTypes),
  email: z
    .email()
    .trim()
    .max(254)
    .transform((v) => v.toLowerCase()),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(phoneRegex)
    .refine((v) => {
      const digits = v.replace(/\D/g, "");
      return (
        digits.length >= 7 &&
        digits.length <= 15 &&
        !/^(\d)\1+$/.test(digits) &&
        !v.startsWith("+0")
      );
    }),
  message: z
    .string()
    .trim()
    .min(10)
    .max(3000)
    .refine((v) => !v.includes("\0")),
  website: z.string().optional().default(""),
});
