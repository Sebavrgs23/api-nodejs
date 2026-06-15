import express from "express";
import donacionRoutes from "./routes/donacion.routes.js";
import estadoDonacionRoutes from "./routes/estadoDonacion.routes.js"; 

const app = express();

app.use(express.json());

app.use("/donaciones", donacionRoutes);
app.use("/estados-donacion", estadoDonacionRoutes);

export default app;