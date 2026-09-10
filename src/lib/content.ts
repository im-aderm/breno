import fs from 'fs';
import path from 'path';

export interface PageContent {
  title: string;
  description: string;
  content: string;
}

const CONTENT_DIR = path.join(process.cwd(), 'src', 'content');

export function getContent(collection: string, slug: string | string[]): PageContent | null {
  const slugPath = Array.isArray(slug) ? path.join(...slug) : slug;
  const filePath = path.join(CONTENT_DIR, collection, `${slugPath}.json`);
  
  if (!fs.existsSync(filePath)) {
    return null;
  }
  
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as PageContent;
  } catch (err) {
    console.error(`Error reading content for ${collection}/${slugPath}:`, err);
    return null;
  }
}

export function getSingleSlugs(collection: string): { slug: string }[] {
  const dir = path.join(CONTENT_DIR, collection);
  if (!fs.existsSync(dir)) return [];
  
  const files = fs.readdirSync(dir);
  return files
    .filter(file => file.endsWith('.json'))
    .map(file => ({
      slug: file.replace(/\.json$/, '')
    }));
}

export function getNestedSlugs(collection: string): { slug: string[] }[] {
  const baseDir = path.join(CONTENT_DIR, collection);
  if (!fs.existsSync(baseDir)) return [];
  
  function scan(dir: string, prefix: string[] = []): string[][] {
    let results: string[][] = [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      if (entry.isDirectory()) {
        results = results.concat(scan(path.join(dir, entry.name), [...prefix, entry.name]));
      } else if (entry.name.endsWith('.json')) {
        const slugName = entry.name.replace(/\.json$/, '');
        results.push([...prefix, slugName]);
      }
    }
    return results;
  }
  
  const allPaths = scan(baseDir);
  return allPaths.map(slugArr => ({ slug: slugArr }));
}
