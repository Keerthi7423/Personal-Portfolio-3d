const nodemailer = require('nodemailer');

const sendEmail = async ({ subject, html, text }) => {
    // Skip gracefully if email credentials are not configured yet
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.warn('⚠️ Email credentials not set in .env. Skipping email notification.');
        return null;
    }

    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST || 'smtp.gmail.com',
        port: Number(process.env.EMAIL_PORT) || 587,
        secure: false, // true for 465, false for 587
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const mailOptions = {
        from: `"Portfolio Empire" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_TO || process.env.EMAIL_USER,
        subject,
        text,
        html
    };

    const info = await transporter.sendMail(mailOptions);
    return info;
};

module.exports = sendEmail;