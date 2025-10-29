const Director = require('./models/director');
const { request, response } = require('express');

// Crear un nuevo director
const createDirector = async (req = request, res = response) => {
    try {
        const { nombres } = req.body;
        const datos = { nombres };

        const director = new Director(datos);
        await director.save();
        res.status(201).json(director);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

// Obtener todos los directores
const getDirectores = async (req = request, res = response) => {
    try {
        const directores = await Director.find();
        return res.json(directores);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

// Buscar director por nombre
const getDirectorByNombre = async (req = request, res = response) => {
    try {
        const { nombres } = req.params;
        const director = await Director.findOne({ nombres });
        return res.json(director);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

// Buscar directores por estado
const getDirectorByEstado = async (req = request, res = response) => {
    try {
        const { estado } = req.params;
        const estadoBoolean = estado === 'true';
        const directores = await Director.find({ estado: estadoBoolean });
        return res.json(directores);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

// Buscar director por fecha de creación
const getDirectorByFechaCreacion = async (req = request, res = response) => {
    try {
        const { fechaCreacion } = req.params;
        const director = await Director.find({ fechaCreacion });
        return res.json(director);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

// Buscar director por fecha de actualización
const getDirectorByFechaActualizacion = async (req = request, res = response) => {
    try {
        const { fechaActualizacion } = req.params;
        const director = await Director.find({ fechaActualizacion });
        return res.json(director);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: 'Error en el servidor' });
    }
};

module.exports = {
    createDirector,
    getDirectores,
    getDirectorByNombre,
    getDirectorByEstado,
    getDirectorByFechaCreacion,
    getDirectorByFechaActualizacion
};
