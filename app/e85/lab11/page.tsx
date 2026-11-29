import { Code } from '@/components/writeup/Code';
import { Figure } from '@/components/writeup/Figure';
import { Writeup, writeupMetadata } from '@/components/writeup/Writeup';
import { multicycle } from '../code';
import diagram from './diagram.png';
import waves from './waves.png';

const href = '/e85/lab11';
export const metadata = writeupMetadata(href);

export default function Lab11() {
  return (
    <Writeup href={href} meta={<p>Spent 8 Hours.</p>}>
      <h2>Overview</h2>
      <p>
        In this lab, using the controller from Lab 10, we build, simulate, and debug a multicycle RISC-V processor in SystemVerilog. Unlike the
        single-cycle processor, it has a single unified memory for instructions and data, so the connections between the controller, datapath,
        and memory change.
      </p>

      <Figure src={diagram} alt="Hand-drawn block diagram of the multicycle RISC-V processor: controller, datapath and external memory" />
      <Figure
        src={waves}
        alt="Questa simulation of the multicycle processor, annotated, with the transcript showing the simulation succeeded"
        caption="Questa"
      />
      <Code lang="multicycleProcessor.sv">{multicycle}</Code>
    </Writeup>
  );
}
