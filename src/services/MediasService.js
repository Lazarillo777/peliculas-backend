import {axiosConfig} from "../configuration/axiosConfig";

const obtenerMedias = () => {
    return axiosConfig.get('/api/medias', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

const crearMedia = (data = {}) => {
    return axiosConfig.post('/api/medias', data, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })      
}

const obtenerMediaPorTitulo = (titulo) => {
    return axiosConfig.get(`/api/medias/${titulo}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}
const editarMedia = (id, data = {}) => {
    return axiosConfig.put(`/api/medias/${id}`, data, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

const eliminarMedia = (id) => {
    return axiosConfig.delete(`/api/medias/${id}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

export{
    obtenerMedias,
    crearMedia,
    obtenerMediaPorTitulo,
    editarMedia,
    eliminarMedia
}