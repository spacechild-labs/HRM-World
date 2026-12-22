import fs from 'fs';

const text = fs.readFileSync('kannaka_extracted.txt', 'utf8');
const pages = text.split(/----------------Page \(\d+\) Break----------------/);

pages.forEach((p, idx) => {
  const lines = p.split('\n').map(l => l.trim()).filter(Boolean);
  const header = lines.find(l => l.includes('/') && !l.includes('KANNAKA LABS')) || lines[0] || '';
  console.log(`Page ${idx + 1}: ${header}`);
});