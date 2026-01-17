# 🔐 Gmail App Password Setup - Step by Step

## ⚠️ IMPORTANT: You must use an APP PASSWORD, not your regular password!

### **Step 1: Enable 2-Factor Authentication**

1. Go to: https://myaccount.google.com/security
2. Scroll down and look for "2-Step Verification"
3. Click "Enable 2-Step Verification"
4. Follow the prompts (use your phone number)
5. Verify your identity and complete setup

> **This is REQUIRED for App Passwords to work!**

### **Step 2: Generate App Password**

1. Go to: https://myaccount.google.com/apppasswords
2. Select:
   - **App:** Mail
   - **Device:** Windows Computer (or your device)
3. Click "Generate"
4. Copy the **16-character password** that appears (includes spaces)

Example: `abcd efgh ijkl mnop`

### **Step 3: Update .env File**

Open `.env` and replace the EMAIL_PASSWORD:

```
EMAIL_USER=vaibhavartificialeyecarecentre@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
ADMIN_EMAIL=vaibhavartificialeyecarecentre@gmail.com
CUSTOMER_EMAIL=customer@example.com
PORT=3000
```

⚠️ **Keep spaces in the password - they are important!**

### **Step 4: Restart Server**

```bash
npm start
```

---

## ✅ Test Email

Once configured, fill out the appointment form on the website. If successful, you'll see:
- ✓ Success message on screen
- ✓ Email in your inbox

---

## ❌ Still Getting Errors?

### Check these:

1. **2-Factor Authentication enabled?**
   - Visit: https://myaccount.google.com/security
   - Look for "2-Step Verification" - should be ON

2. **Using App Password?**
   - Generated from: https://myaccount.google.com/apppasswords
   - NOT your regular Gmail password

3. **Correct email format?**
   - Include spaces: `abcd efgh ijkl mnop`
   - Not: `abcdefghijklmnop`

4. **Clear .env file?**
   - No extra spaces before/after
   - Correct email address

5. **Restart server after changes?**
   - Stop with Ctrl+C
   - Run: `npm start`

---

## 🔗 Quick Links

- 2-Step Verification: https://myaccount.google.com/security
- App Passwords: https://myaccount.google.com/apppasswords
- Gmail Help: https://support.google.com/accounts

**Need more help?** Check Gmail's official guide for app passwords.
