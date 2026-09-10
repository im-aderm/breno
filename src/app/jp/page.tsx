import React from 'react';
import { notFound } from 'next/navigation';
import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const filePath = path.join(process.cwd(), 'src', 'content', 'jp.json');
  if (!fs.existsSync(filePath)) return {};
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  return {
    title: data.title || 'Breno',
    description: data.description || undefined,
  };
}

export default async function Page() {
  const filePath = path.join(process.cwd(), 'src', 'content', 'jp.json');
  if (!fs.existsSync(filePath)) {
    notFound();
  }
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

  return (
    <div dangerouslySetInnerHTML={{ __html: data.content }} />
  );
}
