import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, '..', '..', 'mobile', 'assets', 'fonts');
const destDir = path.resolve(__dirname, '..', 'public', 'fonts');

async function ensureDir(dir) {
  try {
    await fs.mkdir(dir, { recursive: true });
  } catch (err) {
    // ignore
  }
}

async function copyFonts() {
  try {
    await ensureDir(destDir);
    const files = await fs.readdir(srcDir);
    const fontFiles = files.filter((f) => /Satoshi/i.test(f));
    if (fontFiles.length === 0) {
      console.warn('No Satoshi font files found in', srcDir);
      return;
    }
    for (const file of fontFiles) {
      const src = path.join(srcDir, file);
      const dest = path.join(destDir, file);
      await fs.copyFile(src, dest);
      console.log('Copied', file);
    }
    console.log('Fonts copied to', destDir);
  } catch (err) {
    console.error('Error copying fonts:', err);
    process.exit(1);
  }
}

copyFonts();
