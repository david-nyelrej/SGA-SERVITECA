const Cita = require('../models/Cita');


// ==========================================
// REGISTRAR CITA
// ==========================================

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


// ==========================================
// OBTENER TODAS LAS CITAS
// ==========================================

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


// ==========================================
// OBTENER UNA CITA POR ID
// ==========================================

exports.obtenerCitaPorId = async (req, res) => {

    try {

        const cita = await Cita.findById(req.params.id);

        if (!cita) {

            return res.status(404).json({

                mensaje: "Cita no encontrada"

            });

        }

        res.json(cita);

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: "Error al obtener la cita"

        });

    }

};