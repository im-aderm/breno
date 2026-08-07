import React from 'react';
import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const dir = path.join(process.cwd(), 'connector-partners');
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir);
  return files
    .filter(file => file.endsWith('.html'))
    .map(file => ({
      slug: file.replace(/\.html$/, '')
    }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function Page(props: PageProps) {
  const { slug } = await props.params;
  const filePath = path.join(process.cwd(), 'connector-partners', `${slug}.html`);
  if (!fs.existsSync(filePath)) {
    notFound();
  }
  
  const html = fs.readFileSync(filePath, 'utf-8');
  
  // Extract main content block
  let mainContent = '';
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
  
  if (startIdx === -1 || endIdx === -1) {
    notFound();
  }
  
  mainContent = html.substring(startIdx, endIdx);
  
  // Clean links: replace href="*.html" with href="*" and href="*.html#..." with href="*#..."
  mainContent = mainContent.replace(/href="([^"]+)\.html"/g, 'href="$1"');
  mainContent = mainContent.replace(/href='([^\']+)\.html'/g, "href='$1'");
  
  // Replace index.html
  mainContent = mainContent.replace(/href="\/index"/g, 'href="/"');
  mainContent = mainContent.replace(/href='\/index'/g, "href='/'");
  mainContent = mainContent.replace(/href="index"/g, 'href="/"');
  mainContent = mainContent.replace(/href='index'/g, "href='/'");
  
  return (
    <div dangerouslySetInnerHTML={{ __html: mainContent }} />
  );
}
