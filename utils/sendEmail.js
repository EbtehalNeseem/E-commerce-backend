const nodemailer = require("nodemailer");

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.ADMIN_USER,
    pass: process.env.ADMIN_PASS,
  },
});


async function sendEmail (to, subject , text , html){
    try {
  const info = await transporter.sendMail({
    from: process.env.ADMIN_USER, // sender address
    to, // list of recipients
    subject, // subject line
    text, // plain text body
    html, // HTML body
  });
  console.log("Message sent: %s", info.messageId);
} catch (err) {
  console.error("Error while sending mail:", err);
}
}


module.exports = sendEmail