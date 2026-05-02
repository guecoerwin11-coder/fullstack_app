const jwt = require('jsonwebtoken')

const protect = (req, res, next) => {
    try{
        const authHead = req.headers.authorization

        if(!authHead || !authHead.startsWith('Bearer ')){
            return res.status(401).json({
                message: 'no token, access denied'
            })
        }

        const token = authHead.split(' ')[1]
        const decode = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decode
        next()
    }catch(err){
        res.status(500).json({
            message: 'invalid token'
        })
    }
}

module.exports = protect