const mongoose = require('mongoose')

const connectDb = () => {
    try{
        mongoose.connect(process.env.MONGODB_URI,{
            tls: true,
            tlsAllowInvalidCertificates: true,
            serverSelectionTimeoutMS: 10000
        })

        console.log('Database connected to the server')
    }
    catch(err){
        console.log('server failed to connect')
    }
}

module.exports = connectDb