const { Router } = require('express'); 
const { validationResult, check } = require('express-validator');
const Productora = require('../models/Productora');

const router = Router();

// ✅ Crear una productora
router.post(
  '/',
  [
    check('nombreDeLaProductora', 'El nombre es obligatorio').not().isEmpty(),
    check('estado', 'El estado es obligatorio').not().isEmpty(),
    check('fechaDeCreacion', 'La fecha de creación es obligatoria').isDate(),
    check('fechaDeActualizacion', 'La fecha de actualización es obligatoria').isDate(),
    check('slogan', 'El slogan es obligatorio').not().isEmpty(),
    check('descripcion', 'La descripción es obligatoria').not().isEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const existeProductora = await Productora.findOne({ nombreDeLaProductora: req.body.nombreDeLaProductora });
      if (existeProductora) {
        return res.status(400).json({ msg: 'La productora ya existe' });
      }

      const productora = new Productora(req.body);
      await productora.save();

      res.status(201).json(productora);
    } catch (error) {
      console.error('❌ Error al crear productora:', error);
      res.status(500).json({ msg: 'Error en el servidor' });
    }
  }
);

// ✅ Obtener todas las productoras
router.get('/', async (req, res) => {
  try {
    const productoras = await Productora.find();
    res.json(productoras);
  } catch (error) {
    console.error('❌ Error al obtener productoras:', error);
    res.status(500).json({ msg: 'Error en el servidor' });
  }
});

router.post('/', async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const existeProductora = await Productora.findOne({ nombreDeLaProductora: req.body.nombreDeLaProductora });
    if (existeProductora) {
      return res.status(400).json({ msg: 'La productora ya existe' });
    }

    const productora = new Productora(req.body);
    await productora.save();

    res.status(201).json(productora);
  } catch (error) {
    console.error('❌ ERROR AL CREAR PRODUCTORA:', error); // 👈 AGREGA ESTO
    res.status(500).json({ msg: 'Error en el servidor' });
  }
});


module.exports = router;
