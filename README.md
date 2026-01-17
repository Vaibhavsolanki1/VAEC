# Vaibhav Artificial Eye Care Centre - Website

A fully functional website with email appointment booking system.

## Features

✓ Responsive design using Tailwind CSS  
✓ Email appointment booking system  
✓ Local image gallery  
✓ Professional UI with animations  
✓ Form validation and error handling  
✓ Email notifications to admin and customers  

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Generate Placeholder Images

```bash
# First install canvas (required for image generation)
npm install canvas

# Then create the images
node create-images.js
```

**Note:** If you prefer manual image creation:
- Open `generate-images.html` in your browser
- Download the generated placeholder images
- Create a `frontend/images/` folder
- Place all images inside

### 3. Configure Email (Gmail)

#### Step 1: Enable 2-Factor Authentication
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable 2-Factor Authentication

#### Step 2: Generate App Password
1. Visit [App Passwords](https://myaccount.google.com/apppasswords)
2. Select "Mail" and "Windows Computer"
3. Copy the 16-character password

#### Step 3: Create .env File
```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your credentials:
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx  (16-char password from above)
ADMIN_EMAIL=admin@vaibhaveye.com
CUSTOMER_EMAIL=customer@example.com
PORT=3000
```

### 4. Run the Server

```bash
npm start
```

The server will start on `http://localhost:3000`

Open `http://localhost:3000` in your browser.

### 5. Test the Appointment Form

1. Navigate to "Book Appointment" section
2. Fill in the form:
   - Full Name
   - Phone Number
   - Appointment Date
3. Click "Request Appointment"
4. Check your email for confirmation!

## File Structure

```
Vaibhav Artificial/
├── frontend/
│   ├── index.html           (Main website)
│   └── images/
│       ├── hero-bg.jpg
│       ├── prosthetic-closeup.jpg
│       ├── patient-consultation.jpg
│       ├── lab-craftsmanship.jpg
│       ├── digital-iris.jpg
│       ├── fitting-session.jpg
│       └── finished-prosthesis.jpg
├── server.js               (Express backend)
├── create-images.js        (Image generation script)
├── package.json            (Dependencies)
├── .env                    (Email credentials)
└── .env.example            (Example config)
```

## Technologies Used

- **Frontend:** HTML5, Tailwind CSS, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Email:** Nodemailer
- **Images:** Canvas (for placeholder generation)

## API Endpoints

### POST /api/send-appointment
Sends an appointment request email.

**Request Body:**
```json
{
  "name": "John Doe",
  "phone": "+91 98765 43210",
  "date": "2025-02-15"
}
```

**Success Response:**
```json
{
  "success": true,
  "message": "Appointment request submitted successfully..."
}
```

## Troubleshooting

### Email not sending?
- Check if SMTP credentials in .env are correct
- Verify 2-Factor Authentication is enabled
- Use App Password (not regular Gmail password)
- Check "Less secure app access" if using old Gmail account

### Images not loading?
- Ensure `frontend/images/` directory exists
- Run `node create-images.js` to generate images
- Check file paths in index.html

### Port already in use?
Change the PORT in `.env` file or kill the process using port 3000:
```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## Development

To run with auto-reload on changes:
```bash
npm run dev
```

(Requires nodemon: `npm install --save-dev nodemon`)

## License

ISC

## Support

For support, contact:
- Phone: +91 92786 36714, +91 98711 82788
- Address: 624/4, Sunday Market, Nathupura, Burari, Delhi - 110084
