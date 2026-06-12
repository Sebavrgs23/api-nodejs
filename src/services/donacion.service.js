import { donacionRepository } from "../repositories/donacion.repository.js";

const repository = new donacionRepository();

class DonacionService { 
    async obtenerDonaciones() {
        return await repository.findAll();
    }

    async obtenerDonacionPorId(id) {
        return await repository.findById(id);
    }

    async guardarDonacion(data) {
        data.fechaRegistro = new Date(); 
        return await repository.create(data);
    }

    async actualizarDonacion(id, data) {
        const existente = await repository.findById(id);
        if (!existente) return null;
        return await existente.update({
            tipoRecursoId: data.tipoRecursoId,
            cantidad: data.cantidad,
            donanteUid: data.donanteUid,
            centroAcopioId: data.centroAcopioId,
            estadoId: data.estadoId,
            fechaCita: data.fechaCita,
            observacion: data.observacion
        });
    }

    async actualizarDonacionParcial(id, data) {
        const existente = await repository.findById(id);
        if (!existente) return null;

        if (data.tipoRecursoId !== undefined) existente.tipoRecursoId = data.tipoRecursoId;
        if (data.cantidad !== undefined) existente.cantidad = data.cantidad;
        if (data.donanteUid !== undefined) existente.donanteUid = data.donanteUid;
        if (data.centroAcopioId !== undefined) existente.centroAcopioId = data.centroAcopioId;
        if (data.estadoId !== undefined) existente.estadoId = data.estadoId;
        if (data.fechaCita !== undefined) existente.fechaCita = data.fechaCita;
        if (data.observacion !== undefined) existente.observacion = data.observacion;

        return await existente.save();
    }

    async eliminarDonacion(id) {
        const existente = await repository.findById(id);
        if (!existente) throw new Error("Donación no encontrada");
        await existente.destroy();
    }

    async obtenerPorEstado(estadoId) {
        return await repository.findByEstadoId(estadoId);
    }

    async obtenerPorDonante(uid) {
        return await repository.findByDonanteUid(uid);
    }

    async obtenerPorCentro(centroId) {
        return await repository.findByCentroAcopioId(centroId);
    }

    async obtenerPorTipoRecurso(tipoId) {
        return await repository.findByTipoRecursoId(tipoId);
    }

    async obtenerPorEstadoYCentro(estadoId, centroId) {
        return await repository.findByEstadoIdAndCentroAcopioId(estadoId, centroId);
    }
}
const donacionServiceInstance = new DonacionService();
export default donacionServiceInstance;