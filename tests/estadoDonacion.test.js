import estadoDonacion from '../src/model/estadoDonacion.model.js';
import { describe, test, expect } from '@jest/globals';

describe('Pruebas unitarias del Modelo estadoDonacion', () => {

test('Debería crear un estadoDonacion válido', async () => {
    const datosValidos = {
    nombre: 'Pendiente'
    };

    const estado = estadoDonacion.build(datosValidos);

    expect(estado.dataValues.nombre).toBe('Pendiente');
});

test('Debería fallar si no se proporciona el nombre', async () => {
    const datosInvalidos = {};

    const estado = estadoDonacion.build(datosInvalidos);

    try {
    await estado.validate();
    throw new Error('El modelo debería haber fallado sin el campo nombre');
    } catch (error) {
    expect(error.name).toBe('SequelizeValidationError');
    }
});
});