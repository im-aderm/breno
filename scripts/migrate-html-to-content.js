const fs = require('fs');
const path = require('path');

const ROOT_DIR = process.cwd();
const CONTENT_DIR = path.join(ROOT_DIR, 'src', 'content');

function ensureDirSync(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function getFiles(dir, ext) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      if (!['node_modules', '.next', '.git', 'out', '.agents', 'src'].includes(file)) {
        results = results.concat(getFiles(fullPath, ext));
      }
    } else if (file.endsWith(ext)) {
      results.push(fullPath);
    }
  });
  return results;
}

function extractContent(html) {
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  
  const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
  const description = descMatch ? descMatch[1].trim() : '';

  const mainStart = html.indexOf('<main id="main"');
  const mainWrapperStart = html.indexOf('<div class="main-wrapper"');
  const mainFallbackStart = html.indexOf('<main');
  
  let startIdx = -1;
  let endIdx = -1;
  
  if (mainStart !== -1) {
    startIdx = mainStart;
    endIdx = html.indexOf('</main>', startIdx);
    if (endIdx !== -1) endIdx += '</main>'.length;
  } else if (mainWrapperStart !== -1) {
    startIdx = mainWrapperStart;
    const footerStart = html.indexOf('<footer');
    if (footerStart !== -1) {
      endIdx = footerStart;
    } else {
      const footerClassStart = html.indexOf('class="footer');
      if (footerClassStart !== -1) {
        endIdx = footerClassStart;
      }
    }
  } else if (mainFallbackStart !== -1) {
    startIdx = mainFallbackStart;
    endIdx = html.indexOf('</main>', startIdx);
    if (endIdx !== -1) endIdx += '</main>'.length;
  }
  
  let mainContent = '';
  if (startIdx !== -1 && endIdx !== -1) {
    mainContent = html.substring(startIdx, endIdx);
  } else {
    const bodyStart = html.indexOf('<body');
    const bodyEnd = html.indexOf('</body>');
    if (bodyStart !== -1 && bodyEnd !== -1) {
      const bodyInnerStart = html.indexOf('>', bodyStart) + 1;
      mainContent = html.substring(bodyInnerStart, bodyEnd);
    } else {
      mainContent = html;
    }
  }

  // Clean links
  mainContent = mainContent.replace(/ href="([^"]+)\.html"/g, ' href="$1"');
  mainContent = mainContent.replace(/ href='([^']+)\.html'/g, " href='$1'");
  mainContent = mainContent.replace(/ href="\/index"/g, ' href="/"');
  mainContent = mainContent.replace(/ href='\/index'/g, " href='/'");
  mainContent = mainContent.replace(/ href="index"/g, ' href="/"');
  mainContent = mainContent.replace(/ href='index'/g, " href='/'");

  return { title, description, content: mainContent };
}

console.log('Starting HTML extraction into src/content/ ...');
ensureDirSync(CONTENT_DIR);

const htmlFiles = getFiles(ROOT_DIR, '.html');
console.log(`Found ${htmlFiles.length} HTML files.`);

let writtenCount = 0;

htmlFiles.forEach(file => {
  const relPath = path.relative(ROOT_DIR, file);
  const relNoExt = relPath.replace(/\.html$/, '');
  
  // Target json file path in src/content
  const targetJsonPath = path.join(CONTENT_DIR, `${relNoExt}.json`);
  ensureDirSync(path.dirname(targetJsonPath));
  
  const rawHtml = fs.readFileSync(file, 'utf8');
  const data = extractContent(rawHtml);
  
  fs.writeFileSync(targetJsonPath, JSON.stringify(data), 'utf8');
  writtenCount++;
});

console.log(`Successfully migrated ${writtenCount} files to ${CONTENT_DIR}`);
