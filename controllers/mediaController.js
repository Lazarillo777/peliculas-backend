const {get} = require('mongoose')
const Media = require('./models/media');
const { request, response } = require('express')

const createMedia = async (req = request, res = response) => {
    try {
        const { titulo } = req.body
        const datos = { titulo }
        const media = new Media(datos)
        await media.save()
        res.status(201).json(media)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
 const getMedias = async (req = request, res = response) => {
    try {
        const medias = await Media.find()
        return res.json(medias)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}

const getMediaBySerial = async (req = request, res = response) => {
    try {
        const { serial } = req.params
        const media = await Media.find(serial)
        return res.json(media)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getMediaByTitulo = async (req = request, res = response) => {
    try {
        const { titulo } = req.params
        const media = await Media.find(titulo)
        return res.json(media)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getMediaBySinopsis = async (req = request, res = response) => {
    try {
        const { sinopsis } = req.params
        const media = await Media.find(sinopsis)
        return res.json(media)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getMediaByUrl = async (req = request, res = response) => {
    try {
        const { url } = req.params
        const media = await Media.find(url)
        return res.json(media)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getMediaByImagen = async (req = request, res = response) => {
    try {
        const { imagen } = req.params
        const media = await Media.find(imagen)
        return res.json(media)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getMediaFechaCreacion = async (req = request, res = response) => {
    try {
        const { fechaCreacion } = req.params
        const media = await Media.find(fechaCreacion)
        return res.json(media)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getMediaFechaActualizacion = async (req = request, res = response) => {
    try {
        const { fechaActualizacion } = req.params
        const media = await Media.find(fechaActualizacion)
        return res.json(media)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getMediaByAnioEstreno = async (req = request, res = response) => {
    try {
        const { anioEstreno } = req.params
        const media = await Media.find(anioEstreno)
        return res.json(media)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getMediaByGeneroPrincipal = async (req = request, res = response) => {
    try {
        const { generoPrincipal } = req.params
        const media = await Media.find(generoPrincipal)
        return res.json(media)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getMediaByDirectorPrincipal = async (req = request, res = response) => {
    try {
        const { directorPrincipal } = req.params
        const media = await Media.find(directorPrincipal)
        return res.json(media)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getMediaByProductora = async (req = request, res = response) => {
    try {
        const { productora } = req.params
        const media = await Media.find(productora)
        return res.json(media)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}
const getMediaByTipo = async (req = request, res = response) => {
    try {
        const { tipo } = req.params
        const media = await Media.find(tipo)
        return res.json(media)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ msg: 'Error en el servidor' })
    }
}

module.exports = {
    createMedia,
    getMedias,
    getMediaBySerial,
    getMediaByTitulo,
    getMediaBySinopsis,
    getMediaByUrl,
    getMediaByImagen,
    getMediaFechaCreacion,
    getMediaFechaActualizacion,
    getMediaByAnioEstreno,
    getMediaByGeneroPrincipal,
    getMediaByDirectorPrincipal,
    getMediaByProductora,
    getMediaByTipo
}