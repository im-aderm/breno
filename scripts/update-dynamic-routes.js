const fs = require('fs');
const path = require('path');

const ROOT_APP = path.join(process.cwd(), 'src', 'app');

function makeSingleSlugPage(collection) {
  return `import React from 'react';
import { notFound } from 'next/navigation';
import { getContent, getSingleSlugs } from '@/lib/content';
import type { Metadata } from 'next';

const COLLECTION = '${collection}';

export async function generateStaticParams() {
  return getSingleSlugs(COLLECTION);
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { slug } = await props.params;
  const data = getContent(COLLECTION, slug);
  if (!data) return {};
  return {
    title: data.title || 'Breno',
    description: data.description || undefined,
  };
}

export default async function Page(props: PageProps) {
  const { slug } = await props.params;
  const data = getContent(COLLECTION, slug);
  if (!data) {
    notFound();
  }

  return (
    <div dangerouslySetInnerHTML={{ __html: data.content }} />
  );
}
`;
}

function makeCatchAllPage(collection) {
  return `import React from 'react';
import { notFound } from 'next/navigation';
import { getContent, getNestedSlugs } from '@/lib/content';
import type { Metadata } from 'next';

const COLLECTION = '${collection}';

export async function generateStaticParams() {
  return getNestedSlugs(COLLECTION);
}

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { slug } = await props.params;
  const data = getContent(COLLECTION, slug);
  if (!data) return {};
  return {
    title: data.title || 'Breno',
    description: data.description || undefined,
  };
}

export default async function Page(props: PageProps) {
  const { slug } = await props.params;
  const data = getContent(COLLECTION, slug);
  if (!data) {
    notFound();
  }

  return (
    <div dangerouslySetInnerHTML={{ __html: data.content }} />
  );
}
`;
}

// Single slug collections
const singleSlugCollections = [
  'agent-library',
  'agents',
  'ai-agents',
  'ai-assistant',
  'authors',
  'blog',
  'compare',
  'connector-partners',
  'connectors',
  'enterprise-context',
  'events',
  'guides',
  'industries',
  'partners',
  'perspectives',
  'platform',
  'podcast',
  'post',
  'press',
  'product',
  'product-drop',
  'product-tours',
  'prompt-library',
  'webinars',
  'mcp'
];

singleSlugCollections.forEach(col => {
  const dir = path.join(ROOT_APP, col, '[slug]');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const pageFile = path.join(dir, 'page.tsx');
  fs.writeFileSync(pageFile, makeSingleSlugPage(col), 'utf8');
  console.log('Updated/Created single-slug page:', pageFile);
});

// Catch-all collections
const catchAllCollections = [
  'resources',
  'solutions',
  'work-ai-institute'
];

catchAllCollections.forEach(col => {
  // Remove old [slug] if exists
  const oldDir = path.join(ROOT_APP, col, '[slug]');
  if (fs.existsSync(oldDir)) {
    fs.rmSync(oldDir, { recursive: true, force: true });
    console.log('Removed old [slug] for:', col);
  }

  const newDir = path.join(ROOT_APP, col, '[...slug]');
  if (!fs.existsSync(newDir)) {
    fs.mkdirSync(newDir, { recursive: true });
  }
  const pageFile = path.join(newDir, 'page.tsx');
  fs.writeFileSync(pageFile, makeCatchAllPage(col), 'utf8');
  console.log('Created catch-all page:', pageFile);
});

// Create fr and jp localized static pages
function makeLocalizedPage(lang) {
  return `import React from 'react';
import { notFound } from 'next/navigation';
import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const filePath = path.join(process.cwd(), 'src', 'content', '${lang}.json');
  if (!fs.existsSync(filePath)) return {};
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  return {
    title: data.title || 'Breno',
    description: data.description || undefined,
  };
}

export default async function Page() {
  const filePath = path.join(process.cwd(), 'src', 'content', '${lang}.json');
  if (!fs.existsSync(filePath)) {
    notFound();
  }
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

  return (
    <div dangerouslySetInnerHTML={{ __html: data.content }} />
  );
}
`;
}

['fr', 'jp'].forEach(lang => {
  const dir = path.join(ROOT_APP, lang);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const pageFile = path.join(dir, 'page.tsx');
  fs.writeFileSync(pageFile, makeLocalizedPage(lang), 'utf8');
  console.log('Created localized page for', lang, 'at', pageFile);
});

console.log('All dynamic routes successfully updated to use src/content/!');
