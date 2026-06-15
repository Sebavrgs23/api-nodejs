import estadoDonacion from "../model/estadoDonacion.model.js"; 

export class estadoDonacionRepository {
async findAll() {

    return await estadoDonacion.findAll();
}

async create(data) {

    return await estadoDonacion.create(data);
}
}