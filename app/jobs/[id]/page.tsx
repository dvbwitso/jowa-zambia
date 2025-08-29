import React from 'react';
import JobDetailClient from './JobDetailClient';
import { getJobById } from '@/lib/data';

export default function JobDetailPage({ params }: { params: { id: string } }) {
  // Note: Since this is a server component and localStorage is not available,
  // we'll pass null and let the client component handle the data fetching
  return <JobDetailClient initialJob={null} jobId={params.id} />;
}