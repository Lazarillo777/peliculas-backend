const {get} = require('mongoose')
const Tipo = require('./models/tipo')
const { request, response } = require('express')

const createTipo = async (req = request, res = response) => {
    try {
        const { nombre } = req.body
        const datos = { nombre }
        const tipo = new Tipo(datos)
        await tipo.save()
        res.status(201).json(tipo)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getTipos = async (req = request, res = response) => {
    try {
        const tipos = await Tipo.find()
        return res.json(tipos)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getTipoByNombre = async (req = request, res = response) => {
    try {
        const { nombre } = req.params
        const tipo = await Tipo.find(nombre)
        return res.json(tipo)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getTipoByFechaCreacion = async (req = request, res = response) => {
    try {
        const { fechaCreacion } = req.params
        const tipo = await Tipo.find(fechaCreacion)
        return res.json(tipo)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getTipoByFechaActualizacion = async (req = request, res = response) => {
    try {
        const { fechaActualizacion } = req.params
        const tipo = await Tipo.find(fechaActualizacion)
        return res.json(tipo)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getTipoByDescripcion = async (req = request, res = response) => {
    try {
        const { descripcion } = req.params
        const tipo = await Tipo.find(descripcion)
        return res.json(tipo)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}

module.exports = {
    createTipo,
    getTipos,
    getTipoByNombre,
    getTipoByFechaCreacion,
    getTipoByFechaActualizacion,
    getTipoByDescripcion
}

/*nombre: { type: String, required: true },
    fechaCreacion: { type: Date, default: Date.now },
    fechaActualizacion: { type: Date, default: Date.now },
    descripcion: { type: String, required: true }*/