import { Code } from '@/components/writeup/Code';
import { Writeup, writeupMetadata } from '@/components/writeup/Writeup';
import { matrix } from '../code';

const href = '/e85/lab6';
export const metadata = writeupMetadata(href);

export default function Lab6() {
  return (
    <Writeup href={href} meta={<p>Spent 6 hours on this lab</p>}>
      <h2>Objective</h2>
      <p>
        The purpose of this lab is to familiarize yourself with programming and debugging in C on an embedded microcontroller. Specifically, you
        will write some linear algebra routines that will help you become comfortable with loops, arrays, and pointers.
      </p>
      <p>In this and subsequent labs, you will be using the SparkFun RED-V Thing Plus (“Red-Five”) microcontroller board.</p>

      <Code lang="lab6_ar.c">{matrix}</Code>
    </Writeup>
  );
}
