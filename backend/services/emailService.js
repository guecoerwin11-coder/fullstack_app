const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
})

const welcomeEmail = async(toEmail, name) => {
    const mails = {
        from: process.env.EMAIL_USER,
        to: toEmail,
        suject: 'Welcome to the Club',
        text: `Greetings to the newly registered user, we humbly welcome you ${name}`
    }

    await transporter.sendMail(mails)
}

module.exports = { welcomeEmail }