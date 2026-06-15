import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const estadoDonacion = sequelize.define(
  "estadoDonacion",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: "estado_donacion", 
    schema: "donaciones",         
    timestamps: false,            
  }
);

export default estadoDonacion;