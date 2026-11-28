import { Header } from '@/components/Header';
import { Waveform } from '@/components/waveform/Waveform';
import { nowEdge } from '@/lib/time';

export default function Home() {
  return (
    <main className="mx-auto max-w-[1240px] px-[max(4vw,16px)] pb-12">
      <Header />
      <Waveform buildNow={nowEdge(new Date())} />
    </main>
  );
}
