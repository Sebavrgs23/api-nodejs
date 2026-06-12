import { estadoDonacionRepository } from "../repositories/estadoDonacion.repository.js"; // Ajusta según tus archivos

const repository = new estadoDonacionRepository();

class EstadoDonacionService {
async obtenerEstados() {
    return await repository.findAll();
}

async guardarEstado(data) {
    return await repository.create(data);
}
}


const estadoDonacionServiceInstance = new EstadoDonacionService();
export default estadoDonacionServiceInstance;