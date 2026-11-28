import { Code } from '@/components/writeup/Code';
import { Figure, Figures } from '@/components/writeup/Figure';
import { Writeup, writeupMetadata } from '@/components/writeup/Writeup';
import { decoder } from '../code';
import board1 from './board-1.jpg';
import board2 from './board-2.jpg';
import board3 from './board-3.jpg';
import board4 from './board-4.jpg';
import gates from './gates.jpg';
import rtl from './rtl.png';
import truthTable from './truth-table.png';
import waves from './waves.png';

const href = '/e85/lab2';
export const metadata = writeupMetadata(href);

export default function Lab2() {
  return (
    <Writeup href={href} meta={<p>Spent 5.5 hours on lab.</p>}>
      <h2>Objective</h2>
      <p>
        The purpose of this lab is to learn to use Field Programmable Gate Array (FPGA) tools to simulate a SystemVerilog description of
        combinational logic, then synthesize it onto the FPGA and download it onto an FPGA board. The lab tutorial will walk you through a full
        adder and then you will design an instruction decoder circuit.
      </p>

      <Figures cols={2}>
        <Figure src={truthTable} alt="Hand-drawn truth table and simplified Boolean equations for ALUControl" cols={2} />
        <Figure src={gates} alt="Hand-drawn gate-level schematic of the decoder" cols={2} />
      </Figures>
      <Code lang="decoder.sv">{decoder}</Code>
      <Figure src={rtl} alt="Quartus RTL Viewer schematic of the decoder" caption="Quartus RTL Viewer" />
      <Figure src={waves} alt="Questa simulation waveforms for the decoder testbench" caption="Questa" />
      <p>Yes the waveforms worked correctly outputting HIGHs and LOWs by the given truth table .tv file.</p>
      <p>* My questa wave-forms worked after I removed a comment in the first line of my .tv file.</p>
      <p>Yes, the DE0-CV Board properly executed the decoder via the Verilog code.</p>
      <Figures cols={4}>
        <Figure src={board1} alt="DE0-CV board running the decoder, input combination 1" cols={4} />
        <Figure src={board2} alt="DE0-CV board running the decoder, input combination 2" cols={4} />
        <Figure src={board3} alt="DE0-CV board running the decoder, input combination 3" cols={4} />
        <Figure src={board4} alt="DE0-CV board running the decoder, input combination 4" cols={4} />
      </Figures>
    </Writeup>
  );
}
