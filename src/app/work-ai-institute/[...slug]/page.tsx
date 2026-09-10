import React from 'react';
import { notFound } from 'next/navigation';
import { getContent, getNestedSlugs } from '@/lib/content';
import type { Metadata } from 'next';

const COLLECTION = 'work-ai-institute';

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
