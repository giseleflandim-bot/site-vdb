const express = require('express');
const nodemailer = require('nodemailer');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Configure Multer for file uploads (temporary storage)
const upload = multer({ dest: 'uploads/' });

// Email Configuration
// NOTE: For Gmail, you usually need to use an "App Password" if 2FA is enabled.
// Configure environment variables for security in production.
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'giseleflandim@gmail.com', // Your email
    pass: process.env.EMAIL_PASSWORD || 'your-app-password-here' // Replace with App Password
  }
});

app.post('/api/send-email', upload.single('file'), async (req, res) => {
  const { name, company, email } = req.body;
  const file = req.file;

  console.log(`Received submission from ${name} (${company})`);

  try {
    const mailOptions = {
      from: `"${name}" <${email}>`, // Sender address (might be overridden by Gmail)
      to: 'giseleflandim@gmail.com', // Receiver
      subject: `Nova Avaliação Solicitada - ${company}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2 style="color: #0A3D2E;">Nova Solicitação de Avaliação</h2>
          <p><strong>Nome:</strong> ${name}</p>
          <p><strong>Empresa:</strong> ${company}</p>
          <p><strong>Email de Contato:</strong> ${email}</p>
          <hr/>
          <p>Um arquivo foi anexado a esta solicitação.</p>
        </div>
      `,
      attachments: file ? [
        {
          filename: file.originalname,
          path: file.path
        }
      ] : []
    };

    // Send email
    await transporter.sendMail(mailOptions);

    // Clean up uploaded file after sending
    if (file) {
      fs.unlinkSync(file.path);
    }

    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ message: 'Error sending email', error: error.toString() });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});