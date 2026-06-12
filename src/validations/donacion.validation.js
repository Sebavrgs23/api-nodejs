import { z } from "zod";

export const donacionSchema = z.object({
  tipoRecursoId: z
    .number({
      required_error: "El tipoRecursoId es obligatorio",
    })
    .int("El tipoRecursoId debe ser un número entero")
    .positive("El tipoRecursoId debe ser un ID válido"),

  cantidad: z
    .number({
      required_error: "La cantidad es obligatoria",
    })
    .positive("La cantidad debe ser un número mayor a 0"),

  donanteUid: z
    .string({
      required_error: "El donanteUid es obligatorio",
    })
    .min(1, "El UID del donante no puede estar vacío")
    .max(128, "El UID del donante no puede superar los 128 caracteres"),

  centroAcopioId: z
    .number({
      required_error: "El centroAcopioId es obligatorio",
    })
    .int("El centroAcopioId debe ser un número entero")
    .positive("El centroAcopioId debe ser un ID válido"),

estadoId: z
    .number({
    required_error: "El estadoId es obligatorio para asociar la donación",
    })
    .int("El estadoId debe ser un número entero")
    .positive("El estadoId debe ser un ID válido"),


fechaCita: z
    .string()
    .datetime({ message: "La fecha de la cita debe tener un formato de fecha válido (ISO 8601)" })
    .nullable() 
    .optional(), 
observacion: z
    .string()
    .nullable()
    .optional(), 
});