const { Router } = require('express');
const Media = require('../models/Media');
const { validationResult, check } = require('express-validator');

const router = Router();

// 📌 POST: Crear nueva media
router.post(
  '/',
  [
    check('serial', 'El serial es obligatorio').not().isEmpty(),
    check('titulo', 'El título es obligatorio').not().isEmpty(),
    check('sinopsis', 'La sinopsis es obligatoria').not().isEmpty(),
    check('url', 'La URL es obligatoria y debe ser válida').isURL(),
    check('imagen', 'La imagen es obligatoria').not().isEmpty(),

    // 🔧 Corregido: acepta cualquier formato de fecha válida
    check('fechaCreacion', 'La fecha de creación es obligatoria')
  .custom(value => {
    if (!value) {
      throw new Error('La fecha de creación es obligatoria');
    }
    const date = new Date(value);
    if (isNaN(date.getTime())) {
      throw new Error('Formato de fecha no válido');
    }
    return true;
  }),
    check('fechaActualizacion', 'La fecha de actualización es obligatoria')
      .custom(value => {
        if (!value) throw new Error('La fecha de actualización es obligatoria');
        if (isNaN(Date.parse(value))) throw new Error('Formato de fecha no válido');
        return true;
      }),

    check('anioEstreno', 'El año de estreno es obligatorio')
      .isInt({ min: 1800, max: new Date().getFullYear() }),
    check('generoPrincipal', 'El género principal es obligatorio').not().isEmpty(),
    check('directorPrincipal', 'El director principal es obligatorio').not().isEmpty(),
    check('productora', 'La productora es obligatoria').not().isEmpty(),
    check('tipo', 'El tipo es obligatorio').not().isEmpty()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      // ⚠️ Verificar si ya existe el serial
      const existeMedia = await Media.findOne({ serial: req.body.serial });
      if (existeMedia) {
        return res.status(400).json({ msg: 'El medio ya existe' });
      }

      // ✅ Crear nueva media con fechas personalizadas
      const media = new Media({
        serial: req.body.serial,
        titulo: req.body.titulo,
        sinopsis: req.body.sinopsis,
        url: req.body.url,
        imagen: req.body.imagen,
        fechaCreacion: new Date(req.body.fechaCreacion),
        fechaActualizacion: new Date(req.body.fechaActualizacion),
        anioEstreno: req.body.anioEstreno,
        generoPrincipal: req.body.generoPrincipal,
        directorPrincipal: req.body.directorPrincipal,
        productora: req.body.productora,
        tipo: req.body.tipo
      });

      await media.save();
      res.status(201).json({ msg: 'Media creada correctamente', media });

    } catch (error) {
      console.error(error);
      res.status(500).json({ msg: 'Error en el servidor' });
    }
  }
);

// 📌 GET: Listar todas las medias
router.get('/', async (req, res) => {
  try {
    const medias = await Media.find();
    res.json(medias);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Error en el servidor' });
  }
});

module.exports = router;
