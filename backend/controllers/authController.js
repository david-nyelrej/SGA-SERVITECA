const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
exports.login = async (req, res) => {

    const { correo, password } = req.body;
    const usuario = await User.findOne({ correo });

    if (!usuario) {
        return res.status(404).json({
            msg: 'Usuario no encontrado'
        });
    }

    const validPassword = await bcrypt.compare(password, usuario.password);

    if (!validPassword) {
        return res.status(401).json({
            msg: 'Contraseña incorrecta'
        });
    }

    const token = jwt.sign(
        {
            id: usuario._id
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '8h'
        }
    );

    res.json({
        token,
        usuario
    });
}