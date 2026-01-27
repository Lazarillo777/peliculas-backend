const { Router } = require('express');
const { validationResult, check } = require('express-validator');
const Director = require('../models/Director'); // ✅ Ruta corregida

const router = Router();

// Crear un nuevo director
router.post(
  '/',
  [
    check('nombres', 'El nombre es obligatorio').not().isEmpty(),
    check('estado', 'El estado es obligatorio').not().isEmpty(),
    check('fechaCreacion', 'La fecha de creación es obligatoria').isDate(),
    check('fechaActualizacion', 'La fecha de actualización es obligatoria').isDate(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      // Verificar si el director ya existe por nombre
      const existeDirector = await Director.findOne({ nombres: req.body.nombres });
      if (existeDirector) {
        return res.status(400).json({ msg: 'El director ya existe' });
      }

      // Crear nuevo director
      const director = new Director({
        nombres: req.body.nombres,
        estado: req.body.estado,
        fechaCreacion: req.body.fechaCreacion,
        fechaActualizacion: req.body.fechaActualizacion,
      });

      await director.save();
      res.status(201).json(director);

    } catch (error) {
      console.error(error);
      res.status(500).json({ msg: 'Error en el servidor' });
    }
  }
);

// Obtener todos los directores
router.get('/', async (req, res) => {
  try {
    const directores = await Director.find();
    res.json(directores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Error en el servidor' });
  }
});

module.exports = router;
