const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'frontend')));

// Serve index.html for root path
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// Email configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com',
    pass: process.env.EMAIL_PASSWORD || 'your-app-password'
  },
  tls: {
    rejectUnauthorized: false
  }
});

// Send appointment request email
app.post('/api/send-appointment', async (req, res) => {
  try {
    const { name, phone, date } = req.body;

    if (!name || !phone || !date) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Email to admin
    const adminMailOptions = {
      from: process.env.EMAIL_USER || 'your-email@gmail.com',
      to: process.env.ADMIN_EMAIL || 'admin@vaibhaveye.com',
      subject: 'New Appointment Request - Vaibhav Eye Care',
      html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2 style="color: #2B3E3A;">New Appointment Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Requested Date:</strong> ${date}</p>
          <p style="color: #666; margin-top: 20px;">Please contact the patient to confirm the appointment.</p>
        </div>
      `
    };

    // Email to customer
    const customerMailOptions = {
      from: process.env.EMAIL_USER || 'your-email@gmail.com',
      to: process.env.CUSTOMER_EMAIL || 'customer@example.com',
      subject: 'Appointment Confirmation - Vaibhav Eye Care',
      html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2 style="color: #2B3E3A;">Appointment Request Received</h2>
          <p>Dear ${name},</p>
          <p>Thank you for booking an appointment with Vaibhav Artificial Eye Care Centre.</p>
          <p><strong>Your Request Details:</strong></p>
          <p>Phone: ${phone}</p>
          <p>Requested Date: ${date}</p>
          <p style="margin-top: 20px;">We will contact you shortly to confirm your appointment.</p>
          <p style="margin-top: 30px; color: #666;">
            <strong>Vaibhav Artificial Eye Care Centre</strong><br>
            Phone: +91 92786 36714, +91 98711 82788<br>
            Address: 624/4, Sunday Market, Nathupura, Burari, Delhi - 110084
          </p>
        </div>
      `
    };

    // Send both emails
    await transporter.sendMail(adminMailOptions);
    console.log('Admin notification sent');

    res.json({ 
      success: true, 
      message: 'Appointment request submitted successfully. Check your email for confirmation.' 
    });

  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ error: 'Failed to process appointment request' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Fallback for any other routes - serve index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
