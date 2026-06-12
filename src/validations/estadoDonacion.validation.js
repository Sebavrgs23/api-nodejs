import { z } from "zod";

export const estadoDonacionSchema = z.object({
  nombre: z
    .string({
      required_error: "El nombre del estado es obligatorio",
      invalid_type_error: "El nombre debe ser una cadena de texto",
    })
    .min(1, "El nombre no puede estar vacío")
    .max(50, "El nombre no puede superar los 50 caracteres"), 
});