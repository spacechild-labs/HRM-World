import fs from 'fs';

const text = fs.readFileSync('kannaka_extracted.txt', 'utf8');
const pages = text.split(/----------------Page \(\d+\) Break----------------/);
console.log('Total pages:', pages.length);

pages.forEach((p, idx) => {
  const lines = p.split('\n').map(l => l.trim()).filter(Boolean);
  console.log(`Page ${idx + 1}: ${lines.slice(0, 4).join(' // ').slice(0, 140)}`);
});