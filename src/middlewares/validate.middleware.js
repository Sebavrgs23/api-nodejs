import { ZodError } from "zod";

export const validate = (schema) => async (req, res, next) => {
try {
    req.body = schema.parse(req.body);
    
    next();
} catch (error) {
    if (error instanceof ZodError) {
    return res.status(400).json({
        status: "Error de Validación",
        errors: error.errors.map((err) => ({
        campo: err.path.join("."),
        mensaje: err.message
        })),
    });
    }

    return res.status(500).json({
    message: "Internal Server Error",
    error: error.message
    });
}
};