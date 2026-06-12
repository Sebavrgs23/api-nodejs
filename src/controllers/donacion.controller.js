import donacionService from "../services/donacion.service.js";

const donacionController = {
  crear: async (req, res) => {
    try {
      const { tipoRecursoId, cantidad, donanteUid, centroAcopioId, estadoId, observacion } = req.body;

      // Validación preventiva rápida para que responda con un 400 limpio si falta la cantidad
      if (cantidad === undefined || cantidad === "") {
        return res.status(400).json({
          errors: [{ campo: "cantidad", message: "La cantidad es requerida" }]
        });
      }

      // Si falta el estadoId, devolvemos un 400 descriptivo en lugar de dejar que explote la BD
      if (!estadoId) {
        return res.status(400).json({ message: "El campo estadoId es obligatorio" });
      }

      const nuevaDonacion = await donacionService.guardarDonacion({
        tipoRecursoId,
        cantidad,
        donanteUid,
        centroAcopioId,
        estadoId,
        observacion
      });

      return res.status(201).json(nuevaDonacion);
    } catch (error) {
      console.error(" Error real en crear donación:", error);
      return res.status(500).json({ message: error.message });
    }
  },

  // Mantén tus métodos obtenerPorId, obtenerPorDonante y eliminar tal y como los dejamos en el paso anterior...
  obtenerPorId: async (req, res) => {
    try {
      const { id } = req.params;
      if (!id || id === "undefined") return res.status(400).json({ message: "ID inválido" });
      const registro = await donacionService.obtenerDonacionPorId(id);
      if (!registro) return res.status(404).json({ message: "No encontrado" });
      return res.status(200).json(registro);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  obtenerPorDonante: async (req, res) => {
    try {
      const { uid } = req.params;
      const registros = await donacionService.obtenerPorDonante(uid);
      return res.status(200).json(registros || []);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  eliminar: async (req, res) => {
    try {
      const { id } = req.params;
      if (!id || id === "undefined") return res.status(400).json({ message: "ID no válido" });
      await donacionService.eliminarDonacion(id);
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
};

export default donacionController;