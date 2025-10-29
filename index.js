// Importa el framework Express
const express = require('express');
const swaggerJSDoc = require('swagger-jsdoc')
const swaggerUi = require('swagger-ui-express')
const { mongoConn } = require('./db/connect-mongo-db');
const cors = require('cors');
require('dotenv').config();

mongoConn();

const app = express();
const port = process.env.PORT || 4000;

// Middlewares
app.use(cors({
  origin: '*'}
));
app.use(express.json());

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    message: 'API de películas y series',
    version: 1.0,
    Registros_disponibles:{
      generos: '/api/generos',
      productoras: '/api/productoras',
      directores: '/api/directores',
      medias: '/api/medias',
      tipos: '/api/tipos'
    }
  });
});


app.use('/api/directores', require('./routes/director'));

app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});

// Ruta de prueba para recibir POST y ver el body
app.post('/', async (req, res) => {
  console.log("BODY RECIBIDO:", req.body); // ✅ Aquí sí puedes usar req
  res.json({ msg: 'Datos recibidos correctamente', body: req.body });
});

// Simulación de login básico
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (username === 'admin' && password === 'password') {
    res.json({ success: true, message: 'Login exitoso' });
  } else {
    res.status(401).json({ success: false, message: 'Credenciales incorrectas' });
  }
});

// // Rutas de tu API
app.use('/api/directores', require('./routes/director'));
app.use('/api/medias', require('./routes/media'));
app.use('/api/productoras', require('./routes/productora'));
app.use('/api/tipos', require('./routes/tipo'));
app.use('/api/generos', require('./routes/genero'));
// // app.use('/api/usuarios', require('./routes/usuario'));

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});
