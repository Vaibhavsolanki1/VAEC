# 🚀 QUICK START GUIDE

## Complete Setup in 5 Minutes

### **Windows Users:**
```bash
setup.bat
```

### **Mac/Linux Users:**
```bash
chmod +x setup.sh
./setup.sh
```

---

## Manual Setup

### **Step 1: Install Dependencies**
```bash
npm install
```

### **Step 2: Configure Email**

#### Get Gmail App Password:
1. Visit: https://myaccount.google.com/apppasswords
2. Select "Mail" and "Windows Computer" (or your device)
3. Copy the 16-character password

#### Update .env File:
```
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
ADMIN_EMAIL=your-email@gmail.com
CUSTOMER_EMAIL=your-email@gmail.com
PORT=3000
```

### **Step 3: Generate Images**
```bash
npm install canvas
node create-images.js
```

### **Step 4: Start Server**
```bash
npm start
```

Server running at: **http://localhost:3000**

---

## Test the Website

1. Open http://localhost:3000 in your browser
2. Click "Book Appointment"
3. Fill in the form
4. Click "Request Appointment"
5. Check your email! ✉️

---

## Project Structure

```
Vaibhav Artificial/
├── frontend/
│   ├── index.html
│   └── images/              ← Gallery images here
├── server.js                ← Backend API
├── create-images.js         ← Generate images
├── .env                     ← Your config (edit this!)
├── package.json
└── README.md
```

---

## Features ✨

✅ Responsive design
✅ Email appointments
✅ Local images
✅ Form validation
✅ Error handling
✅ Loading states
✅ Alert notifications

---

## Troubleshooting

### Port 3000 already in use?
```bash
npm start -- --port 3001
```

### Images not showing?
```bash
node create-images.js
```

### Email not working?
- Check .env credentials
- Enable 2FA on Gmail
- Use App Password (not regular password)

---

**Questions?** See README.md for detailed documentation.
