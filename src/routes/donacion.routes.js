import { Router } from "express";
import donacionController from "../controllers/donacion.controller.js";

const router = Router();

router.post("/", donacionController.crear);
router.get("/:id", donacionController.obtenerPorId); 
router.get("/donante/:uid", donacionController.obtenerPorDonante); // Requerido por el test
router.delete("/:id", donacionController.eliminar);

export default router;