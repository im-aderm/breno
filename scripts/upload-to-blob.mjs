import fs from 'fs';
import path from 'path';
import { put } from '@vercel/blob';

// Load .env.local if BLOB_READ_WRITE_TOKEN is not in process.env
if (!process.env.BLOB_READ_WRITE_TOKEN && fs.existsSync('.env.local')) {
  const envContent = fs.readFileSync('.env.local', 'utf-8');
  for (const line of envContent.split('\n')) {
    const trimmed = line.trim();
    if (trimmed.startsWith('BLOB_READ_WRITE_TOKEN=')) {
      process.env.BLOB_READ_WRITE_TOKEN = trimmed.replace('BLOB_READ_WRITE_TOKEN=', '').replace(/^["']|["']$/g, '');
    }
  }
}

const token = process.env.BLOB_READ_WRITE_TOKEN;
if (!token) {
  console.error('Error: BLOB_READ_WRITE_TOKEN is not set in environment or .env.local.');
  process.exit(1);
}

const imagesToUpload = [
  'public/images/header-logo.png',
  'public/images/footer-logo.png',
  'public/images/footer-logo-watermark.png',
  'public/images/favicon.png',
  'public/images/cta.png',
  'public/images/search.png',
  'public/images/fragmented-tools.png',
  'public/images/homepage/hero.png',
  'public/images/homepage/hero-glow.png',
  'public/images/homepage/breno_enterprise_monolith.jpg',
];

async function main() {
  console.log('Starting upload to Vercel Blob...');
  const mapping = {};

  for (const localPath of imagesToUpload) {
    if (!fs.existsSync(localPath)) {
      console.warn(`File not found: ${localPath}`);
      continue;
    }
    const filename = path.basename(localPath);
    const blobPath = localPath.replace(/^public\//, '');
    const fileBuffer = fs.readFileSync(localPath);

    console.log(`Uploading ${blobPath}...`);
    const blob = await put(blobPath, fileBuffer, {
      access: 'public',
      token,
      addRandomSuffix: false,
    });

    console.log(`Uploaded ${blobPath} -> ${blob.url}`);
    mapping['/' + blobPath] = blob.url;
  }

  // Save mapping to JSON
  fs.writeFileSync('blob-images-mapping.json', JSON.stringify(mapping, null, 2));
  console.log('\nSaved mapping to blob-images-mapping.json');

  // Replace references in src
  console.log('Replacing references in src/...');
  replaceReferences(mapping);
  console.log('Done replacing references.');
}

function replaceReferences(mapping) {
  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (/\.(tsx|ts|jsx|js|css|json)$/.test(entry.name)) {
        let content = fs.readFileSync(fullPath, 'utf-8');
        let modified = false;
        for (const [localUrl, blobUrl] of Object.entries(mapping)) {
          if (content.includes(localUrl)) {
            content = content.replaceAll(localUrl, blobUrl);
            modified = true;
          }
        }
        if (modified) {
          fs.writeFileSync(fullPath, content);
          console.log(`Updated references in ${fullPath}`);
        }
      }
    }
  }
  walk('src');
}

main().catch((err) => {
  console.error('Upload failed:', err);
  process.exit(1);
});
