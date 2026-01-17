const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

// Create images directory if it doesn't exist
const imagesDir = path.join(__dirname, 'frontend', 'images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

const images = [
  { name: 'hero-bg.jpg', title: 'Eye Care Clinic', color: '#2B3E3A' },
  { name: 'prosthetic-closeup.jpg', title: 'Prosthetic Eye', color: '#4A7C7E' },
  { name: 'patient-consultation.jpg', title: 'Consultation', color: '#6B9DAF' },
  { name: 'lab-craftsmanship.jpg', title: 'Lab Work', color: '#87CEEB' },
  { name: 'digital-iris.jpg', title: 'Digital Imaging', color: '#5FB3D5' },
  { name: 'fitting-session.jpg', title: 'Fitting Session', color: '#3E9BC0' },
  { name: 'finished-prosthesis.jpg', title: 'Final Result', color: '#2B7A9B' }
];

images.forEach((img, index) => {
  const canvas = createCanvas(1200, 600);
  const ctx = canvas.getContext('2d');

  // Parse hex color
  const colorInt = parseInt(img.color.slice(1), 16);
  const r = (colorInt >> 16) & 255;
  const g = (colorInt >> 8) & 255;
  const b = colorInt & 255;

  // Create gradient
  const gradient = ctx.createLinearGradient(0, 0, 1200, 600);
  gradient.addColorStop(0, img.color);
  gradient.addColorStop(1, `rgb(${Math.min(r + 50, 255)}, ${Math.min(g + 50, 255)}, ${Math.min(b + 50, 255)})`);

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1200, 600);

  // Draw text
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.font = 'bold 64px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(img.title, 600, 300);

  // Draw subtitle
  ctx.font = '32px Arial';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.fillText('Vaibhav Artificial Eye Care', 600, 400);

  // Save image
  const buffer = canvas.toBuffer('image/jpeg');
  fs.writeFileSync(path.join(imagesDir, img.name), buffer);
  console.log(`✓ Created ${img.name}`);
});

console.log(`\n✓ All ${images.length} images created successfully!`);
