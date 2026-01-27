const mongoose = require('mongoose')

const mongoConn = async () => {
    try {
        await mongoose.connect(
            process.env.MONGO_URI,{
            dbName: 'peliculas',       // Nombre de la base de datos
            useNewUrlParser: true,     // Evita advertencias del parser
            useUnifiedTopology: true,  // Mejora la estabilidad de la conexión

      family: 4,  // Use la IPv4, no la IPv6
            },

        )
        console.log('Conectado a Mongo')
    } catch(error) {
        console.log('Error', error)
        throw new Error('No se pudo conectar a Mongo')
    }
}

module.exports = { mongoConn }