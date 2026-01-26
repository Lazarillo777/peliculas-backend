import { axiosConfig } from "../configuration/axiosConfig";

const obtenerProductoras = () => {
    return axiosConfig.get('/api/productoras', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

const crearProductora = (data = {}) => {
    return axiosConfig.post('/api/productoras', data, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

const obtenerProductoraPorNombre = (nombre) => {
    return axiosConfig.get(`/api/productoras/${nombre}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

const editarProductora = (id, data = {}) => {
    return axiosConfig.put(`/api/productoras/${id}`, data, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

const eliminarProductora = (id) => {
    return axiosConfig.delete(`/api/productoras/${id}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

export {
    obtenerProductoras,
    crearProductora,
    obtenerProductoraPorNombre,
    editarProductora,
    eliminarProductora
}