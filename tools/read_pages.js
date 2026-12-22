import fs from 'fs';

const filePath = 'kannaka_extracted.txt';

if (!fs.existsSync(filePath)) {
  console.log(`File '${filePath}' does not exist. Skipping read.`);
} else {
  try {
    const text = fs.readFileSync(filePath, 'utf8');
    const pages = text.split(/----------------Page \(\d+\) Break----------------/);

    for (let i = 0; i < Math.min(18, pages.length); i++) {
      console.log(`\n================== PAGE ${i + 1} ==================`);
      const lines = pages[i]
        .split('\n')
        .map(l => l.trim())
        .filter(l => l && !l.includes('KANNAKA LABS') && !l.includes('WORKSHOP DRAFT'));
      console.log(lines.slice(0, 30).join('\n'));
    }
  } catch (error) {
    console.error(`Failed to read '${filePath}':`, error);
  }
}