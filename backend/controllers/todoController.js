const Todo =  require('../models/todo')
const redis = require('../middleware/redis')
const mongoose = require('mongoose')

const getTodos = async(req, res) => {
    try{

        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 3
        const skip = (page - 1) * limit

        const todo = await Todo.findOne({ user: req.user.id })
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: - 1})

        const total = await Todo.countDocuments({ user: req.user.id })

        await redis.set(`todos:${req.user.id}`, JSON.stringify({todos, limit, page, total}), {ex: 60})

        res.status(200).json({
            fromCache: false,
            data: {todos, page, limit, total}
        })
    }catch(err){
        res.status(500).json({message: err.message})
        }
}

const createTodo = async (req, res) => {
    try{

        const todo = await Todo.create(
            {
                title: req.body.title,
                description: req.body.description,
                attachment,
                user: req.user.id
            }
        )

        await redis.del(`todos:${req.user.id}`)

        res.status(201).json({
            message: 'todo saved', data: todo
        })
    }
    catch(err){
        res.status(500).json({message: err.message})
        }
}

const updateTodo = async(req, res) => {
    try{
        if(!mongoose.Types.ObjectId.isValid(req.params.id)){
            return res.status(404).json({message: 'todo is not found'})
        }

        const todo = await Todo.findOneAndUpdate(
            {id: req.params.id, user: req.user.id},
            {title: req.body.title, description: req.body.description, done: req.body.done},
            {new: true, runValidators: true}
        )

        if(!todo){
            return res.status(404).json({message: 'todo is not found'})
        }

        //clear cache
        await redis.del(`todos:${req.user.id}`)

        res.status(200).json({
            message: 'todo successfully updated', data: todo
        })

    }catch(err){
        res.status(500).json({message: err.message})
    }
}

const delTodo = async (req, res) => {
    try{
        if(!mongoose.Types.Object.isValid(req.params.id)){
            return res.status(404).json({message: 'Todo is not found'})
        }

        const todo = await Todo.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        })

        if(!todo){
            return res.status(404).json({message: 'todo is not found'})
        }

        await redis.del(`todos:${req.user.id}`)

        res.status(200).json({
            message: 'todo deleted'
        })
    }
    catch(err){
        res.status(500).json({message: err.message})
    }
}

module.exports = {
    getTodos,
    createTodo,
    updateTodo,
    delTodo
}