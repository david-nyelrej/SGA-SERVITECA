const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({

    nombre: String,

    correo: {
        type: String,
        unique: true
    },

    password: String,

    rol: {
        type: String,
        enum: ['ADMIN', 'ENCARGADO']
    }});
module.exports = mongoose.model('User', userSchema);