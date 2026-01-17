#!/bin/bash
# Vaibhav Eye Care - Setup Script

echo "================================"
echo "Vaibhav Eye Care - Setup Script"
echo "================================"
echo ""

# Step 1: Install dependencies
echo "📦 Installing dependencies..."
npm install
echo "✓ Dependencies installed"
echo ""

# Step 2: Generate images
echo "🖼️  Generating placeholder images..."
node create-images.js
echo "✓ Images generated"
echo ""

# Step 3: Configuration check
echo "⚙️  Configuration Check:"
if [ -f ".env" ]; then
    echo "✓ .env file exists"
else
    echo "✗ .env file NOT found - creating from template..."
    cp .env.example .env
    echo "⚠️  Please edit .env with your Gmail credentials"
fi
echo ""

# Step 4: Summary
echo "================================"
echo "✓ Setup Complete!"
echo "================================"
echo ""
echo "📝 Next Steps:"
echo "1. Edit .env file with your Gmail credentials"
echo "2. Run: npm start"
echo "3. Open: http://localhost:3000"
echo ""
echo "Need help? Check README.md"
