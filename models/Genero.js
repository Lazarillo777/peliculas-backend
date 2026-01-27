const { Schema, model } = require('mongoose');

const GeneroSchema = new Schema({
  nombres: {
    type: String,
    required: true,
    unique: true
  },
  estado: {
    type: String,
    enum: ['Activo', 'Inactivo'], // 👈 cambia esto
    default: 'Activo'
  },

  fechaCreacion: {
    type: Date,
    default: new Date()
  },
  fechaActualizacion: {
    type: Date,
    default: new Date()
  },
  descripcion: {
    type: String,
    required: false
  }
});

// Exporta solo el modelo
module.exports = model('Genero', GeneroSchema);
