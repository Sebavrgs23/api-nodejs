import estadoDonacionService from "../services/estadoDonacion.service.js"; // Verifica el nombre de tu servicio

const estadoDonacionController = {
crear: async (req, res) => {
    try {
    const { nombre } = req.body;

    if (!nombre || nombre.trim() === "") {
        return res.status(400).json({ 
        status: "Error de Validación",
        message: "El nombre del estado es obligatorio" 
        });
    }

    const nuevoEstado = await estadoDonacionService.guardarEstado({ nombre });
    return res.status(201).json(nuevoEstado);
    } catch (error) {
    console.error("Error real en crear estado:", error);
    return res.status(500).json({ message: error.message });
    }
},

listar: async (req, res) => {
    try {
    const estados = await estadoDonacionService.obtenerEstados();
    return res.status(200).json(estados || []);
    } catch (error) {
    console.error("Error en listar estados:", error);
    return res.status(500).json({ message: error.message });
    }
}
};

export default estadoDonacionController;