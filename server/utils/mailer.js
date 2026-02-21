const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({ jsonTransport: true });

exports.sendOrderConfirmation = async (email, payload) => {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM || 'noreply@thalapathybiriyani.com',
    to: email,
    subject: `Order Confirmation - ${payload.receiptNumber}`,
    text: `Order placed successfully. Receipt: ${payload.receiptNumber}, Amount: ${payload.totalAmount}`,
  });
};
