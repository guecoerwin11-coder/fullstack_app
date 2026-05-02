const redis = require('./redis')

const cacheMid =  (key) => async (req, res, next) => {
    try{
        const cached = await redis.get(key)

        if(!cached){
            console.log('cache hit')
            res.status(200).json({
                fromCache: true, 
                data: cached})
        }

        console.log('getting to database')
        next()

    }catch(err){
        console.log("error cache", err)
        next()
    }
}

module.exports = cacheMid