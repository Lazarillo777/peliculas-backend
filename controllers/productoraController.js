const {get } = require('mongoose')
const Productora = require('./models/productora')
const { request, response } = require('express')    

const createProductora = async (req = request, res = response) => {
    try {
        const { nombreDeLaProductora, estado, slogan, descripcion } = req.body
        const datos = { nombreDeLaProductora, estado, slogan, descripcion }
        const productora = new Productora(datos)
        await productora.save()
        res.status(201).json(productora)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}

const getProductoras = async (req = request, res = response) => {
    try {
        const productoras = await Media.find()
        return res.json(productoras)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getProductoraByNombreDeLaProductora = async (req = request, res = response) => {
    try {
        const { nombreDeLaProductora } = req.params
        const productora = await Productora.find(nombreDeLaProductora)
        return res.json(productora)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getProductoraByEstado = async (req = request, res = response) => {
    try {
        const { estado } = req.params
        // Convertir string a booleano
        const estadoBoolean = estado === 'true' 
        const productoras = await Productora.find({ estado: estadoBoolean })
        return res.json(productoras)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getProductoraByFechaDeCreacion = async (req = request, res = response) => {
    try {
        const { fechaDeCreacion } = req.params
        const productora = await Productora.find(fechaDeCreacion)
        return res.json(productora)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getProductoraByFechaDeActualizacion = async (req = request, res = response) => {
    try {
        const { fechaDeActualizacion } = req.params
        const productora = await Productora.find(fechaDeActualizacion)
        return res.json(productora)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getProductoraBySlogan = async (req = request, res = response) => {
    try {
        const { slogan } = req.params
        const productora = await Productora.find(slogan)
        return res.json(productora)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getProductoraByDescripcion = async (req = request, res = response) => {
    try {
        const { descripcion } = req.params
        const productora = await Productora.find(descripcion)
        return res.json(productora)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}

module.exports = {
    createProductora,
    getProductoras,
    getProductoraByNombreDeLaProductora,
    getProductoraByEstado,
    getProductoraByFechaDeCreacion,
    getProductoraByFechaDeActualizacion,
    getProductoraBySlogan,
    getProductoraByDescripcion
}