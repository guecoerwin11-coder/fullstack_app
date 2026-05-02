const jwt = require('jsonwebtoken')
const bcp = require('bcryptjs')
const User = require('../models/auth')
const { welcomeEmail } = require('../services/emailService')

const register = async(req, res) => {
    try{
        const{name, email, password} = req.body

        const isSaved = await User.findOne({email})

        if(isSaved){
            return res.status(400).json({message: 'email is already exist'})
        }

        const salt = await bcp.genSalt(10)
        const hash = await bcp.hash(password, salt)

        const profilePicture = req.file ? `http://localhost:3000/uploads/${req.file.filename}` : null

        const user = await User.create({
            name, email,
            password: hash,
            profilePicture
        })

        await welcomeEmail(email, name)

        const token = jwt.sign(
            {id: user._id, name: user.name},
            process.env.JWT_SECRET,
            {expiresIn: '7d'}
        )

        res.status(201).json({
            message: 'register successfully',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                profilePicture: user.profilePicture
            }
        })

    }catch(err){
        return res.status(500).json({message: err.message})
    }
}

const login = async (req, res) => {
    try{
        const { email, password } = req.body
        const user = await User.findOne({email})

        if(!user){
            return res.status(404).json({message: 'email is not register'})
        }

        const ifMatch = await bcp.compare(password, user.password)
        if(!ifMatch){
            return res.status(401).json({message: 'password is invalid'})
        }

        const token = jwt.sign(
            {id: user._id, name: user.name},
            process.env.JWT_SECRET,
            {expiresIn: '7d'}
        )

        res.status(200).json({
            message: 'login successfully',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                profilePicture: user.profilePicture
            }
        })

    }catch(err){
        res.status(500).json({message: err.message})
    }
}

module.exports = {
    register,
    login
}