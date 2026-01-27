const { Router } = require('express');
const Tipo = require('../models/Tipo');
const { validationResult, check } = require('express-validator');

const router = Router();

router.post(
    '/',
    [
        check('nombre', 'El nombre es obligatorio').not().isEmpty(),
        check('fechaCreacion', 'La fecha de creación es obligatoria').isDate(),
        check('fechaActualizacion', 'La fecha de actualización es obligatoria').isDate(),
        check('descripcion', 'La descripción es obligatoria').not().isEmpty()
    ],
    async (req, res) => {
        const errors = validationResult(req); // Si hay errores de validación
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }


        try {
            const tipo = new Tipo();  
            tipo.nombre = req.body.nombre;
            tipo.fechaCreacion = Date.now();
            tipo.fechaActualizacion = Date.now();
            tipo.descripcion = req.body.descripcion;
        
            await tipo.save();
            res.status(201).json(tipo);

        } catch (error) {
            console.error(error);
            res.status(500).json({ msg: 'Error en el servidor' });
        }
    }
);

router.get('/', async (req, res) => {
 try {
        const tipos = await Tipo.find().populate([
            { path: 'nombre', select: 'nombre' },
            { path: 'fechaCreacion', select: 'fechaCreacion' },
            { path: 'fechaActualizacion', select: 'fechaActualizacion' },
            { path: 'descripcion', select: 'descripcion' },
        ]);
        res.json(tipos);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error en el servidor' });
    }
});

module.exports = router;