import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import EstadoDonacion from "./estadoDonacion.model.js";

const donacion = sequelize.define(
"Donacion",
{
    id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    },
    tipoRecursoId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: "tipo_recurso_id",
    },
    cantidad: {
    type: DataTypes.DOUBLE,
    allowNull: false,
    },
    donanteUid: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: "donante_uid",
    },
    centroAcopioId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: "centro_acopio_id",
    },
    estadoId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: "estado_id",
    },
    fechaRegistro: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    field: "fecha_registro",
    },
    fechaCita: {
    type: DataTypes.DATE,
    allowNull: true,
    field: "fecha_cita",
    },
    observacion: {
    type: DataTypes.STRING(500),
    allowNull: true,
    },
},
{
    tableName: "donacion",
    schema: "donaciones",
    timestamps: false,
}
);


donacion.belongsTo(EstadoDonacion, { as: "estado", foreignKey: "estadoId" });

export default donacion;