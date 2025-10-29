const { Schema, model } = require('mongoose');

const ProductoraSchema = new Schema({
    nombreDeLaProductora: { type: String, required: true },
    estado: {
  type: String,
  enum: ['Activa', 'Inactiva'], // 👈 cambia aquí
  required: true
},

    fechaDeCreacion: { type: Date, default: Date.now },
    fechaDeActualizacion: { type: Date, default: Date.now },
    slogan: { type: String, required: true },
    descripcion: { type: String, required: true }
});



module.exports = model('Productora', ProductoraSchema);