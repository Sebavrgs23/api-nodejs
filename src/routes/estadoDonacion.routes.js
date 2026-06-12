import { Router } from "express";
import estadoDonacionController from "../controllers/estadoDonacion.controller.js";

const router = Router();

router.post("/", estadoDonacionController.crear);
router.get("/", estadoDonacionController.listar);

export default router;