const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const { login } = require('../controllers/authController');

jest.mock('../models/User');
jest.mock('bcryptjs');
jest.mock('jsonwebtoken');

describe('Pruebas unitarias del inicio de sesión', () => {

    let req;
    let res;

    beforeEach(() => {

        req = {
            body: {
                correo: 'admin@serviteca.com',
                password: '123456'
            }
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        jest.clearAllMocks();

    });


    test('Debe devolver error 404 si el usuario no existe', async () => {

        User.findOne.mockResolvedValue(null);

        await login(req, res);

        expect(User.findOne).toHaveBeenCalledWith({
            correo: 'admin@serviteca.com'
        });

        expect(res.status).toHaveBeenCalledWith(404);

        expect(res.json).toHaveBeenCalledWith({
            msg: 'Usuario no encontrado'
        });

    });


    test('Debe devolver error 401 si la contraseña es incorrecta', async () => {

        const usuario = {
            _id: '123456',
            nombre: 'Administrador',
            correo: 'admin@serviteca.com',
            password: 'hash-falso',
            rol: 'ADMIN'
        };

        User.findOne.mockResolvedValue(usuario);

        bcrypt.compare.mockResolvedValue(false);

        await login(req, res);

        expect(User.findOne).toHaveBeenCalledWith({
            correo: 'admin@serviteca.com'
        });

        expect(bcrypt.compare).toHaveBeenCalledWith(
            '123456',
            'hash-falso'
        );

        expect(res.status).toHaveBeenCalledWith(401);

        expect(res.json).toHaveBeenCalledWith({
            msg: 'Contraseña incorrecta'
        });

    });


    test('Debe permitir el inicio de sesión con credenciales correctas', async () => {

        const usuario = {
            _id: '123456',
            nombre: 'Administrador',
            correo: 'admin@serviteca.com',
            password: 'hash-falso',
            rol: 'ADMIN'
        };

        User.findOne.mockResolvedValue(usuario);

        bcrypt.compare.mockResolvedValue(true);

        jwt.sign.mockReturnValue('token-jwt-falso');

        await login(req, res);

        expect(User.findOne).toHaveBeenCalledWith({
            correo: 'admin@serviteca.com'
        });

        expect(bcrypt.compare).toHaveBeenCalledWith(
            '123456',
            'hash-falso'
        );

        expect(jwt.sign).toHaveBeenCalled();

        expect(res.json).toHaveBeenCalledWith({
            token: 'token-jwt-falso',
            usuario
        });

    });

});