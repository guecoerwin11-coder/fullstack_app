const multer = require('multer')
const path = require('path')

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/')
    },
    filename: (req, file, cb) => {
        const reName = Date.now() + '-' + file.originalname
        cb(null, reName)
    }
});

const fileFilter = (req, file, cb) => {
    const allowed = ['image/png', 'image/jpeg', 'application/pdf', 'application/msword']
    allowed.includes(file.mimetype) ? cb(null, true) : cb(new Error('file is not suppoted'), false)
}

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 1014 * 1024 * 5
    }
})

module.exports = upload