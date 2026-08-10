const mongoose = require('mongoose');

const citaSchema = new mongoose.Schema({

    nombre: {
        type: String,
        required: true
    },

    documento: {
        type: String,
        required: true
    },

    telefono: String,

    correo: String,

    placa: {
        type: String,
        required: true
    },

    marca: String,

    modelo: String,

    color: String,

    anio: Number,

    kilometraje: Number,

    fecha: {
        type: Date,
        required: true
    },

    hora: String,

    estado: {
        type: String,
        default: "Programada"
    },

    tipoAtencion: String,

    prioridad: String,

    servicio: String,

    tecnico: String,

    observaciones: String,

    fechaRegistro: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Cita", citaSchema);