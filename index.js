const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Configura tu correo (puedes usar Gmail, Outlook, etc.)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'correos.sistemaslit@gmail.com',
    pass: 'jnyscqdwsyuazfyw' // Usa contraseña de aplicación, no la normal
  }
});

app.post('/send', async (req, res) => {
  const { name, email, phone, message } = req.body;

  try {
    await transporter.sendMail({
      from: '"Form Web" <correos.sistemaslit@gmail.com>',
      to: 'Jccarpetflooring@gmail.com', // correo del tercero
      subject: 'New message from contact form',
      html: `
        <h3>New message from contact form</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Message:</b> ${message}</p>
      `
    });
    res.json({ ok: true, message: 'Correo enviado' });
  } catch (error) {
    res.status(500).json({ ok: false, message: 'Error enviando correo', error });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log('Servidor corriendo en puerto', PORT));