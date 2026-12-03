'use client';

import dynamic from 'next/dynamic';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { WelcomeScreen } from '@/components/ui/WelcomeScreen';
import { GameHUD } from '@/components/ui/GameHUD';

const World = dynamic(
  () => import('@/components/world/World').then((m) => m.World),
  { ssr: false }
);

export default function HomePage() {
  return (
    <main className="relative h-screen w-screen overflow-hidden bg-slate-950">
      <World />
      <LoadingScreen />
      <WelcomeScreen />
      <GameHUD />
    </main>
  );
}
