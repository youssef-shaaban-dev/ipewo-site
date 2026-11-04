const fs = require('fs');
const path = require('path');

const projectRoot = process.cwd();
const publicDir = path.join(projectRoot, 'public');

// 1. Gather all images in public/
function getFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getFiles(fullPath));
    } else {
      results.push(fullPath);
    }
  });
  return results;
}

const allPublicFiles = getFiles(publicDir);
const imageExtensions = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.ico', '.bmp', '.avif']);
const imageFiles = allPublicFiles.filter((f) => imageExtensions.has(path.extname(f).toLowerCase()));

// 2. Gather all code & data files to search in
function getCodeFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    if (['node_modules', '.next', '.git', '.vscode', '.gemini'].includes(file)) continue;
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getCodeFiles(fullPath));
    } else {
      const ext = path.extname(file).toLowerCase();
      if (['.ts', '.tsx', '.js', '.jsx', '.json', '.css', '.html', '.webmanifest', '.md'].includes(ext)) {
        results.push(fullPath);
      }
    }
  }
  return results;
}

const codeFiles = getCodeFiles(projectRoot);

// Read all code files into memory
const fileContents = codeFiles.map((f) => ({
  path: f,
  relPath: path.relative(projectRoot, f),
  content: fs.readFileSync(f, 'utf8'),
}));

// Also inspect src/data/products.ts or any data files in src/data
console.log(`Found ${imageFiles.length} image files in public/`);
console.log(`Searching across ${fileContents.length} source/config/data files...`);

const usedImages = [];
const unusedImages = [];

for (const imgPath of imageFiles) {
  const relFromPublic = path.relative(publicDir, imgPath).replace(/\\/g, '/');
  const fileName = path.basename(imgPath);
  const nameWithoutExt = path.parse(fileName).name;

  const webPath = '/' + relFromPublic; // e.g. /images/hero/slide-1.webp
  const matches = [];

  for (const file of fileContents) {
    // Check if webPath, relFromPublic, or fileName is in the file
    if (
      file.content.includes(webPath) ||
      file.content.includes(relFromPublic) ||
      file.content.includes(fileName)
    ) {
      matches.push(file.relPath);
    }
  }

  // Favicon and chrome icons referenced by standard next conventions
  const isStandardIcon = [
    'favicon.ico',
    'favicon.svg',
    'favicon-16x16.png',
    'favicon-32x32.png',
    'favicon-48x48.png',
    'apple-touch-icon.png',
    'android-chrome-192x192.png',
    'android-chrome-512x512.png',
    'icon.png',
    'icon-512.png',
    'ipewo-logo.webp',
  ].includes(fileName);

  const stat = fs.statSync(imgPath);

  if (matches.length > 0 || isStandardIcon) {
    usedImages.push({
      relFromPublic,
      size: stat.size,
      matches,
      isStandardIcon,
    });
  } else {
    unusedImages.push({
      fullPath: imgPath,
      relFromPublic,
      size: stat.size,
      nameWithoutExt,
    });
  }
}

console.log('\n--- SUMMARY ---');
console.log(`Used images count: ${usedImages.length}`);
console.log(`Unused images count: ${unusedImages.length}`);

const totalUnusedSize = unusedImages.reduce((sum, img) => sum + img.size, 0);
console.log(`Total unused size: ${(totalUnusedSize / (1024 * 1024)).toFixed(2)} MB`);

console.log('\n--- UNUSED IMAGES LIST ---');
unusedImages.forEach((img) => {
  console.log(`${img.relFromPublic} (${(img.size / 1024).toFixed(1)} KB)`);
});
