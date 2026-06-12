import donacion from "../model/donacion.model.js";
import estadoDonacion from "../model/estadoDonacion.model.js";

export class donacionRepository {
async findAll() {
    return await donacion.findAll({
    include: [{ model: estadoDonacion, as: "estado" }]
    });
}

async findById(id) {
    return await donacion.findByPk(id, {
    include: [{ model: estadoDonacion, as: "estado" }]
    });
}

async create(data) {
    const nuevaDonacion = await donacion.create(data);
    return await this.findById(nuevaDonacion.id);
}

async findByEstadoId(estadoId) {
    return await donacion.findAll({ where: { estadoId }, include: ["estado"] });
}

async findByDonanteUid(donanteUid) {
    return await donacion.findAll({ where: { donanteUid }, include: ["estado"] });
}

async findByCentroAcopioId(centroAcopioId) {
    return await donacion.findAll({ where: { centroAcopioId }, include: ["estado"] });
}

async findByTipoRecursoId(tipoRecursoId) {
    return await donacion.findAll({ where: { tipoRecursoId }, include: ["estado"] });
}

async findByEstadoIdAndCentroAcopioId(estadoId, centroAcopioId) {
    return await donacion.findAll({
    where: { estadoId, centroAcopioId },
    include: ["estado"]
    });
}
}