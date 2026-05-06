const createError = require('http-errors')
const { logger } = require('../utils/winston');
const nodemailer = require('nodemailer');
const config = require('config'); // config

const transporter = nodemailer.createTransport({
    host: config.get('smtp.host'),
    port: config.get('smtp.port'),
    secure: false,
    requireTLS: true,
    auth: {
        user: config.get('smtp.mail'),
        pass: config.get('smtp.password')
    }
});

const sendEmail = async (to, subject, text, html) => {
    // console.log('Preparing to send email...', { to, subject, text, html });
    try {        
        const mailOptions = {
            from: config.get('smtp.from'),
            to,
            subject,
            text,
            html
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent: ' + info.response);
        return info;
    } catch (error) {
        logger.error(error);
        console.log('Error sending email:', error);

        throw createError(500, error);
    }
};

module.exports = { sendEmail };
