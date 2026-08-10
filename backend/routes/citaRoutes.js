const express = require('express');

const router = express.Router();

const citaController = require('../controllers/citaController');


// Registrar cita
router.post('/', citaController.crearCita);


// Obtener todas las citas
router.get('/', citaController.obtenerCitas);


// Obtener una cita por ID
router.get('/:id', citaController.obtenerCitaPorId);


module.exports = router;