const { get } = require('mongoose')
const   Genero = require('./models/genero');
const { request, response } = require('express')

const createGenero = async (req = request, res = response) => {
    try {
        const { nombre } = req.body
        const datos = { nombre }
        const genero = new Genero(datos)
        await genero.save()
        res.status(201).json(genero)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getGeneros = async (req = request, res = response) => {
    try {
        const generos = await Genero.find()
        return res.json(generos)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getGeneroByNombre = async (req = request, res = response) => {
    try {
        const { nombre } = req.params
        const genero = await Genero.find(nombre)
        return res.json(genero)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getGeneroByEstado = async (req = request, res = response) => {
    try {
        const { estado } = req.params
        // Convertir string a booleano
        const estadoBoolean = estado === 'true' 
        const generos = await Genero.find({ estado: estadoBoolean })
        return res.json(generos)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getGeneroByFechaCreacion = async (req = request, res = response) => {
    try {
        const { fechaCreacion } = req.params
        const genero = await Genero.find(fechaCreacion)
        return res.json(genero)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getGeneroByFechaActualizacion = async (req = request, res = response) => {
    try {
        const { fechaActualizacion } = req.params
        const genero = await Genero.find(fechaActualizacion)
        return res.json(genero)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
module.exports = {
    createGenero,
    getGeneros,
    getGeneroByNombre,
    getGeneroByEstado,
    getGeneroByFechaCreacion,
    getGeneroByFechaActualizacion
}