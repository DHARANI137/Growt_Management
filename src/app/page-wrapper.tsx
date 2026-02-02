import dynamic from 'next/dynamic';

const HomeContent = dynamic(() => import('./page-content'), {
  loading: () => <div className="min-h-screen bg-black">Loading...</div>,
  ssr: false, // Disable server-side rendering
});

export default function Home() {
  return <HomeContent />;
}
