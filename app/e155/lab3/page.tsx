import Link from 'next/link';
import { Figure } from '@/components/writeup/Figure';
import { Tex } from '@/components/writeup/Tex';
import { Video } from '@/components/writeup/Video';
import { Writeup, writeupMetadata } from '@/components/writeup/Writeup';
import blockDiagram from './block_diagram.png';
import circuitDiagram from './circuit_diagram.png';

const href = '/e155/lab3';
export const metadata = writeupMetadata(href);

export default function Lab3() {
  return (
    <Writeup
      href={href}
      meta={
        <>
          <p>Hours spent on lab: 45 Hours</p>
          <p>
            Hours procrastinated: <Tex t="\infty" /> Hours :(
          </p>
        </>
      }
    >
      <h2>Overview</h2>
      <p>
        In this lab, expanding on our clock multiplexing knowledge from <Link href="/e155/lab2">Lab 2</Link>, we controlled a two digit
        7-segment-display via inputs of a keypad. This 4 x 4 keypad we use has 8 pins for each row and column connection. We display the most
        recent input on the right digit of the 7-segment-display. On subsequent inputs of the keypad, we should shift the value displayed from the
        right digit to the left digit of the 7-segment-display and simultaneously update the right digit with the new input of the keypad.
      </p>

      <h2>Hardware Setup</h2>
      <p>
        We have a very similar circuit as lab 2 where we used a PNP transistor to control which segment was powered to display two digits with
        limited pins avaliable. This is my breadboard:
      </p>
      <Video id="qC84baOtNdU" title="Lab 03" portrait />

      <h2>Methods</h2>
      <p>
        I broke up the required tasks into different Verilog modules. In the following block diagram you can see each of my modules and how they
        fit together.
      </p>
      <Figure src={blockDiagram} alt="Block Diagram" caption="Block Diagram" narrow />
      <p>
        The modules can be found{' '}
        <a href="https://github.com/abe-3/E155-Microprocessors/tree/main/lab2/fpga/src/lab2_ar/source/src">here</a> in my github.
      </p>

      <h2>Schematic</h2>
      <p>The schematic for the circuit includes the FPGA, Push Buttons, and the 7-segment display.</p>
      <Figure src={circuitDiagram} alt="Schematic" caption="Schematic" />
    </Writeup>
  );
}
