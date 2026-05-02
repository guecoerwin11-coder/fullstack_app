const { z } = require('zod')

const createSchema = z.object({
    title: z.string().min(3, 'nmust atleast 3 characters').max(100),
    description: z.string().max(500).optional()
})

const updateSchema = z.object({
    title: z.string().min(3, 'nmust atleast 3 characters').max(100).optional(),
    description: z.string().max(500).optional(),
    done: z.boolean().optional() 
})

module.exports = {
    createSchema,
    updateSchema
}