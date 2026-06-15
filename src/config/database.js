import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

export const sequelize = new Sequelize(process.env.DATABASE_URL, {
dialect: "postgres",
logging: false, 
});

export const connectDatabase = async () => {
try {
    await sequelize.authenticate();

    await sequelize.query('CREATE SCHEMA IF NOT EXISTS donaciones;');
    
    await sequelize.sync({ alter: true }); 
    
    console.log("PostgreSQL conectado exitosamente.");
} catch (error) {
    console.error("Error al conectar a PostgreSQL:", error);
    process.exit(1);
}
};