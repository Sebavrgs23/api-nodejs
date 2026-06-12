import request from "supertest";
import app from "../src/app.js";
import { sequelize } from "../src/config/database.js";

// Importaciones directas y limpias
import estadoDonacion from "../src/model/estadoDonacion.model.js";
import donacion from "../src/model/donacion.model.js";

let estadoTestId;
let donacionTestId;

beforeAll(async () => {
  // Sincroniza las tablas de la base de datos local
await sequelize.sync({ force: true });
});

afterAll(async () => {
await sequelize.close();
});

// =========================================================================
// TESTS UNIFICADOS DE DONACIONES Y ESTADOS
// =========================================================================
describe("Módulo de Donaciones y Estados de Donación", () => {

  // 1. CREAR ESTADO
test("POST /estados-donacion -> Debe crear un estado correctamente (201)", async () => {
    const res = await request(app)
    .post("/estados-donacion")
    .send({ nombre: "Pendiente" });

    // Si da un error 500 o similar, esto te imprimirá el porqué real de tu backend
    if (res.statusCode !== 201) console.log("🚨 DETALLE ERROR POST ESTADO:", res.body);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.nombre).toBe("Pendiente");
    
    estadoTestId = res.body.id;
});

  // 2. RECHAZAR ESTADO VACÍO
test("POST /estados-donacion -> Debe rechazar un estado con nombre vacío (400)", async () => {
    const res = await request(app)
    .post("/estados-donacion")
    .send({ nombre: "" });

    if (res.statusCode !== 400) console.log("🚨 DETALLE ERROR POST ESTADO VACÍO:", res.body);

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("status", "Error de Validación");
});

  // 3. OBTENER LISTA DE ESTADOS
test("GET /estados-donacion -> Debe obtener la lista de estados (200)", async () => {
    const res = await request(app).get("/estados-donacion");

    if (res.statusCode !== 200) console.log("🚨 DETALLE ERROR GET ESTADOS:", res.body);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
});

  // 4. REGISTRAR DONACIÓN
test("POST /donaciones -> Debe registrar una donación exitosamente (201)", async () => {
    const res = await request(app)
    .post("/donaciones")
    .send({
        tipoRecursoId: 1,
        cantidad: 150.50,
        donanteUid: "auth0|user123456",
        centroAcopioId: 3,
        estadoId: estadoTestId,
        observacion: "Donación inicial de insumos médicos"
    });

    if (res.statusCode !== 201) console.log("🚨 DETALLE ERROR POST DONACIÓN:", res.body);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.donanteUid).toBe("auth0|user123456");
    expect(res.body).toHaveProperty("estado"); 
    expect(res.body.estado.nombre).toBe("Pendiente");

    donacionTestId = res.body.id;
});

  // 5. RECHAZAR DONACIÓN SIN CANTIDAD
test("POST /donaciones -> Debe rechazar si falta un campo obligatorio como cantidad (400)", async () => {
    const res = await request(app)
    .post("/donaciones")
    .send({
        tipoRecursoId: 1,
        donanteUid: "auth0|user123456",
        centroAcopioId: 3,
        estadoId: estadoTestId
    });

    if (res.statusCode !== 400) console.log("🚨 DETALLE ERROR POST DONACIÓN VACÍA:", res.body);

    expect(res.statusCode).toBe(400);
    expect(res.body.errors[0].campo).toBe("cantidad");
});

  // 6. OBTENER DONACIÓN POR ID
test("GET /donaciones/:id -> Debe retornar una donación específica por su ID (200)", async () => {
    const res = await request(app).get(`/donaciones/${donacionTestId}`);

    if (res.statusCode !== 200) console.log("🚨 DETALLE ERROR GET DONACIÓN ID:", res.body);

    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(donacionTestId);
});

  // 7. OBTENER DONACIONES POR DONANTE
test("GET /donaciones/donante/:uid -> Debe filtrar las donaciones de un donante (200)", async () => {
    const res = await request(app).get("/donaciones/donante/auth0|user123456");

    if (res.statusCode !== 200) console.log("🚨 DETALLE ERROR GET DONANTE UID:", res.body);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0].donanteUid).toBe("auth0|user123456");
});

  // 8. ELIMINAR DONACIÓN
test("DELETE /donaciones/:id -> Debe eliminar la donación y devolver sin contenido (204)", async () => {
    const res = await request(app).delete(`/donaciones/${donacionTestId}`);

    if (res.statusCode !== 204) console.log("🚨 DETALLE ERROR DELETE DONACIÓN:", res.body);

    expect(res.statusCode).toBe(204);

    const busqueda = await request(app).get(`/donaciones/${donacionTestId}`);
    expect(busqueda.statusCode).toBe(404);
});

});