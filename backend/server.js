require('dotenv').config();

const express = require('express');
const cors = require('cors');

const conectarDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const citaRoutes = require('./routes/citaRoutes');

const app = express();


// ==========================================
// CONECTAR A MONGODB
// ==========================================

conectarDB();


// ==========================================
// MIDDLEWARES
// ==========================================

app.use(cors());

app.use(express.json());


// ==========================================
// RUTAS
// ==========================================

app.use('/api/auth', authRoutes);

app.use('/api/users', userRoutes);

app.use('/api/citas', citaRoutes);


// ==========================================
// PUERTO
// ==========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Servidor ejecutándose en puerto ${PORT}`);

});