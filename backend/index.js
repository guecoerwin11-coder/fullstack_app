require('dotenv').config()
const express = require('express')
const db = require('./database')
const auth = require('./routes/auth')
const todo = require('./routes/todo')
const mongoose = require('mongoose')
const cors = require('cors')
const path = require('path')
const rate = require('./middleware/reteLimit')

const app = express()
app.use(express.json())

app.use(cors({origin: 'http://localhost:5173'}))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
db()


app.use(rate(10, 60))

app.use('/auth', auth)
app.use('/todos', todo)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`server running port: http://localhost:${PORT}`)
})