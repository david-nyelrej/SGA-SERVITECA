const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.crearUsuario = async (req, res) => {

    try {

        const { nombre, correo, password, rol } = req.body;

        const existe = await User.findOne({ correo });

        if (existe) {
            return res.status(400).json({
                msg: "El usuario ya existe"
            });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordEncriptada = await bcrypt.hash(password, salt);

        const usuario = new User({
            nombre,
            correo,
            password: passwordEncriptada,
            rol
        });

        await usuario.save();

        res.status(201).json({
            msg: "Usuario creado correctamente",
            usuario
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            msg: "Error del servidor"
        });

    }

};