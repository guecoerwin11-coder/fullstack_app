const redis = require('./redis')

const rateLimit = (highRequest = 100, avaiTime = 60) => async (req, res, next) => {
    try{
        const ip = req.ip || req.connection.remoteAddress
        const key = `rate_limit:${ip}`

        const request = await redis.get(key)
        const counts = request ? parseInt(request) : 0

        if(counts >= highRequest){
            return res.status(429).json({
                message: `you hit the request limit, try again after ${avaiTime}`
            })
        }

        if(counts === 0) {
            await redis.get(key, 1, {ex: availTime})
        }
        else{
            await redis.incr(key)
        }

        res.setHeader('X-RateLimit-Limit', highRequest)
        res.setHeader('X-RateLimit-Remaining', highRequest - counts - 1)
    }catch(err){
        next()
    }
}


module.exports = rateLimit