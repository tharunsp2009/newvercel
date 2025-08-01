const nodemailer = require('nodemailer');

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end('Only POST allowed');

  const { name, email, phone, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'tharunsp2006@gmail.com',
      pass: 'adne zvzc cenr cppm' // App password from Gmail settings
    }
  });

  const mailOptions = {
    from: 'tharunsp2006@gmail.com',
    to: 'tharunsp2006@gmail.com',
    subject: `📥 New message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).send('✅ Message sent successfully!');
  } catch (error) {
    console.error('❌ Email error:', error);
    res.status(500).send('❌ Failed to send message');
  }
}
