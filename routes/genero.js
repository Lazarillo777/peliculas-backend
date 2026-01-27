const { Router } = require('express');
const Genero = require('../models/Genero');
const { validationResult, check } = require('express-validator');

const router = Router();

router.post(
    '/',
    [
        check('nombres', 'El nombre es obligatorio').not().isEmpty(),
        check('estado', 'El estado es obligatorio').not().isEmpty(),
        check('fechaCreacion', 'La fecha de creación es obligatoria').isDate(),
        check('fechaActualizacion', 'La fecha de actualización es obligatoria').isDate(),
        check('descripcion', 'La descripción es obligatoria').not().isEmpty(),
    ],
    async (req, res) => {
        const errors = validationResult(req); // Si hay errores de validación
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const existeGenero = await Genero.findOne({ nombre: req.body.nombre });
        if (existeGenero) {
            return res.status(400).json({ msg: 'El género ya existe' });
        }
        let genero = new Genero();
        genero.nombres = req.body.nombres;
        genero.estado = req.body.estado;
        genero.fechaCreacion = req.body.fechaCreacion;
        genero.fechaActualizacion = req.body.fechaActualizacion;
        genero.descripcion = req.body.descripcion;

        try {
            await genero.save();
            res.status(201).json(genero);

        } catch (error) {
            console.error(error);
            res.status(500).json({ msg: 'Error en el servidor' });
        }
    }
);

router.get('/', async (req, res) => {
    try {
        const generos = await Genero.find().populate([
            { path: 'nombres', select: 'nombres' },
            { path: 'estado', select: 'estado' },
            { path: 'fechaCreacion', select: 'fechaCreacion' },
            { path: 'fechaActualizacion', select: 'fechaActualizacion' },
            { path: 'descripcion', select: 'descripcion' },
        ]);
        res.json(generos);

    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error en el servidor' });
    }
});

module.exports = router;
