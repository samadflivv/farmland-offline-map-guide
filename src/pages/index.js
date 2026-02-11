import dynamic from 'next/dynamic';
import { Suspense } from 'react';

// Dynamically import the Map component with no SSR
const Map = dynamic(() => import('../components/Map'), {
  ssr: false,
  loading: () => <div>Loading map...</div>
});

export default function Home() {
  return (
    <main>
      <Suspense fallback={<div>Loading...</div>}>
        <Map />
      </Suspense>
    </main>
  );
} 