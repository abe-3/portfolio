import { Code } from '@/components/writeup/Code';
import { Writeup, writeupMetadata } from '@/components/writeup/Writeup';
import { matrix } from '../code';

const href = '/e85/lab6';
export const metadata = writeupMetadata(href);

export default function Lab6() {
  return (
    <Writeup href={href} meta={<p>Spent 6 hours on this lab</p>}>
      <h2>Overview</h2>
      <p>
        In this lab, we shift away from the FPGA and start writing C for a microcontroller, the SparkFun RED-V Thing Plus. We write linear
        algebra routines for adding, transposing, multiplying and inverting matrices, then use them to solve a system of equations.
      </p>

      <Code lang="lab6_ar.c">{matrix}</Code>
    </Writeup>
  );
}
