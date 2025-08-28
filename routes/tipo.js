const { Router } = require('express');
const Marca = require('../models/Tipo');
const { validationResult, check } = require('express-validator');

const router = Router();

router.post(
    '/',
    [
        check('nombre', 'El nombre es obligatorio').not().isEmpty(),
        check('estado', 'El estado es obligatorio').isIn(['Activo', 'Inactivo'])
    ],
    async (req, res) => {
        const errors = validationResult(req); // Si hay errores de validación
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }


        try {
            const tipo = new Tipo();            
            tipo.serial = req.body.serial;
            tipo.titulo = req.body.titulo;
            tipo.sinopsis = req.body.sinopsis;
            tipo.url = req.body.url;
            tipo.imagen = req.body.imagen;
            tipo.fechaCreacion = Date.now();
            tipo.fechaActualizacion = Date.now();
            tipo.añoEstreno = req.body.añoEstreno;
            tipo.generoPrincipal = req.body.generoPrincipal;
            tipo.directorPrincipal = req.body.directorPrincipal;
            tipo.productora = req.body.productora;
            tipo.tipo = req.body.tipo;
            tipo.director = req.body.director;
            tipo.productora = req.body.productora;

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
        const tipos = await Tipo.find();
        res.json(tipos);

    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error en el servidor' });
    }
});

module.exports = router;