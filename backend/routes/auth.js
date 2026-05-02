const express = require('express')
const router = express.Router()
const validate = require('../middleware/validate')
const { register, login } = require("../controllers/authController")
const { registerSchema, loginSchema } = require('../schema/auth')
const upload = require('../middleware/upload')

router.post('/register', upload.single('profilePicture'), validate(registerSchema), register)
router.post('/login', validate(loginSchema), login)

module.exports = router

