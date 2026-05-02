const { z } = require("zod")

const registerSchema = z.object({
    name: z.string('name is required').min(1),
    email: z.string('must required @').min(1).toLowerCase().email('invalid email address'),
    password: z.string('must a unique characters').min(8).max(64)
});

const loginSchema = z.object({
    email: z.string('must required @').min(1).toLowerCase().email('invalid email address'),
    password: z.string('must a unique characters').min(8).max(64)
});

module.exports = {
    registerSchema,
    loginSchema
};