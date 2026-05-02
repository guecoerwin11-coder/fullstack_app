const express = require('express')
const router = express.Router()
const { getTodos, createTodo, updateTodo, delTodo} = require('../controllers/todoController')
const { createSchema, updateSchema} = require('../schema/todo')
const validate = require('../middleware/validate')
const protect = require('../middleware/protect')
const rtlmt = require('../middleware/reteLimit')
const cache = require('../middleware/cache')
const upload = require('../middleware/upload')

router.get('/', protect, (req, res, next ) => {
    cache(`todos:${req.user.id}`), (req, res, next)
}, getTodos)
router.post('/', protect, upload.single('attachment'), validate(createSchema), createTodo)
router.put('/:id', protect, validate(updateSchema), updateTodo)
router.delete('/:id', protect, delTodo)


module.exports = router