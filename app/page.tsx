import { Header } from '@/components/Header';
import { Waveform } from '@/components/waveform/Waveform';
import { nowEdge } from '@/lib/time';

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-12 md:px-12">
      <Header />
      <Waveform buildNow={nowEdge(new Date())} />
    </main>
  );
}
