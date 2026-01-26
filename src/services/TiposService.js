import { axiosConfig } from "../configuration/axiosConfig";

const obtenerTipos = () => {
    return axiosConfig.get('/api/tipos', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

const crearTipo = (data = {}) => {
    return axiosConfig.post('/api/tipos', data, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

const obtenerTipoPorNombre = (nombre) => {
    return axiosConfig.get(`/api/tipos/${nombre}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

const editarTipo = (id, data = {}) => {
    return axiosConfig.put(`/api/tipos/${id}`, data, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

const eliminarTipo = (id) => {
    return axiosConfig.delete(`/api/tipos/${id}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

export {
    obtenerTipos,
    crearTipo,
    obtenerTipoPorNombre,
    editarTipo,
    eliminarTipo
}