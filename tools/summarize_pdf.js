import fs from 'fs';

const text = fs.readFileSync('kannaka_extracted.txt', 'utf8');
const pages = text.split(/----------------Page \(\d+\) Break----------------/);

pages.forEach((p, idx) => {
  const lines = p
    .split('\n')
    .map(l => l.trim())
    .filter(l => l && !l.includes('KANNAKA LABS') && !l.includes('WORKSHOP DRAFT'));
  
  console.log(`\n=== PAGE ${idx + 1} (${lines.length} lines) ===`);
  console.log(lines.slice(0, 8).join('\n'));
});