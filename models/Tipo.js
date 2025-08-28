const { Schema, model } = require('mongoose');

const TipoEquipoSchema = new Schema({
    serial: { type: String, unique: true, required: true },
    titulo: { type: String, required: true },
    sinopsis: { type: String, required: true },
    url: { type: String, unique: true, required: true },
    imagen: { type: String, required: true },
    fechaCreacion: { type: Date, default: Date.now },
    fechaActualizacion: { type: Date, default: Date.now },
    añoEstreno: { type: Number, required: true },
    generoPrincipal: { type: Schema.Types.ObjectId, ref: 'Genero', required: true },
    directorPrincipal: { type: Schema.Types.ObjectId, ref: 'Director', required: true },
    productora: { type: Schema.Types.ObjectId, ref: 'Productora', required: true },
    tipo: { type: Schema.Types.ObjectId, ref: 'Tipo', required: true },
    director: { type: Schema.Types.ObjectId, ref: 'Director', required: true },
    productora: { type: Schema.Types.ObjectId, ref: 'Productora', required: true }
    
});


module.exports = model('TipoEquipo', TipoEquipoSchema);