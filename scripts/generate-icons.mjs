// Renders PNG fallbacks of public/favicon.svg. Run: node scripts/generate-icons.mjs
import sharp from 'sharp';
const svg = 'public/favicon.svg';
await sharp(svg, { density: 600 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
await sharp(svg, { density: 300 }).resize(32, 32).png().toFile('public/favicon-32.png');
console.log('icons ok');
