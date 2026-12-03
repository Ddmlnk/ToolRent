import { z } from "zod";

export const phoneSchema = z
  .string()
  .transform((value) => value.replace(/[\s()-]/g, ""))
  .pipe(
    z.string().regex(/^\+?380\d{9}$/, "Телефон у форматі +380 XX XXX XX XX"),
  );
