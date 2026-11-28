import { Code } from '@/components/writeup/Code';
import { DataTable } from '@/components/writeup/DataTable';
import { Writeup, writeupMetadata } from '@/components/writeup/Writeup';
import { triggerCheckAsm, triggerCheckC } from '../code';

const href = '/e85/lab9';
export const metadata = writeupMetadata(href);

const timings = [
  ['Trial 1', '8', '1.7', '4.9'],
  ['Trial 2', '5.2', '2.5', '5.2'],
  ['Trial 3', '7.2', '2.1', '6.6'],
  ['Trial 4', '8.4', '2.8', '5.7'],
  ['Trial 5', '5.6', '1.9', '6.1'],
  ['Trial 6', '6.8', '1.6', '7.3'],
  ['Trial 7', '9.2', '2.2', '7.8'],
  ['Trial 8', '8', '1.7', '7'],
  ['Trial 9', '8', '1.6', '7.2'],
  ['Trial 10', '6.4', '2.2', '7.1'],
];

const summary = [
  ['Average', '7.28', '2.03', '6.49'],
  ['Maximum', '9.2', '2.8', '7.8'],
  ['Standard Deviation', '1.28', '0.41', '0.97'],
];

export default function Lab9() {
  return (
    <Writeup href={href} meta={<p>Spent 4 hours on this lab assignment.</p>}>
      <h2>Objective</h2>
      <p>
        The purpose of this lab is to learn to write performance-optimized code in C and assembly language and to understand the relationship
        between the two. Specifically, you will design a microcontroller circuit for an airbag trigger that can respond to a simulated impact as
        quickly as possible and will compare your optimized assembly and C versions to a non-optimized C version.
      </p>

      <DataTable label="Airbag trigger response times" columns={['Time (seconds)', 'Original C', 'Assembly', 'Optimized C']} rows={[...timings, ...summary]} />
      <Code lang="triggerCheck.S">{triggerCheckAsm}</Code>
      <Code lang="lab9_ar.c">{triggerCheckC}</Code>
    </Writeup>
  );
}
