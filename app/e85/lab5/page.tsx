import { Code } from '@/components/writeup/Code';
import { Figure } from '@/components/writeup/Figure';
import { DataTable } from '@/components/writeup/DataTable';
import { Writeup, writeupMetadata } from '@/components/writeup/Writeup';
import { tone } from '../code';
import schematic from './schematic.png';

const href = '/e85/lab5';
export const metadata = writeupMetadata(href);

const frequencies = [
  ['KEY3', 'C', '261.6', '263'],
  ['KEY2', 'E', '329.6', '329'],
  ['KEY1', 'G', '392', '392'],
  ['KEY0', 'A', '440', '438'],
];

export default function Lab5() {
  return (
    <Writeup href={href} meta={<p>Spent 5 hours.</p>}>
      <h2>Overview</h2>
      <p>
        In this lab, we design a 4-key music keyboard on the FPGA that plays notes onto an amplified speaker. Each key sets how much gets added
        to an accumulator every clock cycle, and the top bit of the accumulator drives the speaker as a square wave.
      </p>

      <Figure src={schematic} alt="Hand-drawn schematic: keys select a phase increment that feeds an accumulator flip-flop driving the speaker" narrow />
      <DataTable label="Key frequencies" columns={['Key', 'Note', 'Desired Frequency (Hz)', 'Actual Frequency (Hz)']} rows={frequencies} />
      <p>Made the switches control the octave and combination of key presses make new notes.</p>
      <Code lang="tone.sv">{tone}</Code>
    </Writeup>
  );
}
