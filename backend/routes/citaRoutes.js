const express = require('express');

const router = express.Router();

const citaController = require('../controllers/citaController');


// Registrar una cita

router.post('/', citaController.crearCita);

// Obtener todas las citas

router.get('/', citaController.obtenerCitas);

// Exportar las rutas

module.exports = router;