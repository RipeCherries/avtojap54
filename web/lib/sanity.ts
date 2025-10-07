import { createClient } from '@sanity/client';

export const sanityClient = createClient({
  projectId: '0txncjie',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2024-01-01'
});
