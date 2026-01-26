import {axiosConfig} from "../configuration/axiosConfig";

const obtenerGeneros = () => {
  return axiosConfig.get('/api/generos', {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    }
  })
}

const crearGenero = (data = {}) => {
    return axiosConfig.post('/api/generos', data, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })      
}

const obtenerGeneroPorNombre = (nombre) => {
    return axiosConfig.get(`/api/generos/${nombre}`, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

const editarGenero = (id, data = {}) => {
    return axiosConfig.put(`/api/generos/${id}`, data, {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}

const eliminarGenero = () => {
    return axiosConfig.delete('/api/generos', {
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    })
}


export{
    obtenerGeneros,
    crearGenero,
    obtenerGeneroPorNombre,
    editarGenero,
    eliminarGenero
}