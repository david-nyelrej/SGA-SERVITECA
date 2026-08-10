const Cita = require('../models/Cita');

// Registrar cita

exports.crearCita = async (req, res) => {

    try {

        const cita = new Cita(req.body);

        await cita.save();

        res.status(201).json({

            mensaje: "Cita registrada correctamente",

            cita

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: "Error al registrar la cita"

        });

    }

};

// Obtener todas las citas

exports.obtenerCitas = async (req, res) => {

    try {

        const citas = await Cita.find();

        res.json(citas);

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: "Error al obtener las citas"

        });

    }

};