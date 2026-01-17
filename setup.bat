@echo off
REM Vaibhav Eye Care - Setup Script for Windows

echo ================================
echo Vaibhav Eye Care - Setup Script
echo ================================
echo.

REM Step 1: Install dependencies
echo 📦 Installing dependencies...
call npm install
echo ✓ Dependencies installed
echo.

REM Step 2: Generate images
echo 🖼️  Generating placeholder images...
node create-images.js
echo ✓ Images generated
echo.

REM Step 3: Configuration check
echo ⚙️  Configuration Check:
if exist ".env" (
    echo ✓ .env file exists
) else (
    echo ✗ .env file NOT found - creating from template...
    copy .env.example .env
    echo ⚠️  Please edit .env with your Gmail credentials
)
echo.

REM Step 4: Summary
echo ================================
echo ✓ Setup Complete!
echo ================================
echo.
echo 📝 Next Steps:
echo 1. Edit .env file with your Gmail credentials
echo 2. Run: npm start
echo 3. Open: http://localhost:3000
echo.
echo Need help? Check README.md
echo.
pause
