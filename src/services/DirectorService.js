import {axiosConfig} from "../configuration/axiosConfig";

const obtenerDirectores = () => {
  return axiosConfig.get('/api/directores', {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    }
  })
}

const crearDirector = (data = {}) => {
    return axiosConfig.post('/api/directores', data, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })      
}

const obtenerDirectorPorNombre = (nombre) => {
    return axiosConfig.get(`/api/directores/${nombre}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

const editarDirector = (id, data = {}) => {
    return axiosConfig.put(`/api/directores/${id}`, data, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

const eliminarDirector = (id) => {
    return axiosConfig.delete(`/api/directores/${id}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

export{
    obtenerDirectores,
    crearDirector,
    obtenerDirectorPorNombre,
    editarDirector,
    eliminarDirector
}
