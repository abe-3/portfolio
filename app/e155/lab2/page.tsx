import Link from 'next/link';
import { Figure } from '@/components/writeup/Figure';
import { Tex } from '@/components/writeup/Tex';
import { Writeup, writeupMetadata } from '@/components/writeup/Writeup';
import blockDiagram from './blockDiagram.jpg';
import breadboard from './breadboard.jpg';
import schematic from './schematic.jpg';

const href = '/e155/lab2';
export const metadata = writeupMetadata(href);

export default function Lab2() {
  return (
    <Writeup
      href={href}
      meta={
        <>
          <p>Hours spent on lab: 15 Hours</p>
          <p>Hours procrastinated: 45 Hours :(</p>
        </>
      }
    >
      <h2>Overview</h2>
      <p>
        In this lab, expanding on our 7-segment-display knowledge from <Link href="/e155/lab1">Lab 1</Link>, we controlled a two digit
        7-segment-display with the same pins via multiplexing the power pins based on the clock signal. Controlling each segment with independent
        combinational logic, we toggle between them fast enough to appear as if they are both independently running. Finally, we display the sum
        of the two numbers displayed on the digits as a binary sum in the form of LEDs.
      </p>

      <h2>Hardware Setup</h2>
      <p>
        Our FPGA has 18 GPIO pins available for use. The two 7-segment-displays require 7 pins for each segment, and 2 pins for powering them
        (while an inverter chip could’ve been used, it would’ve been more to breadboard and the pin was available for use). 4 Input pins for the
        DiP switches and 5 output pins for the summation LEDs, so we utilized all available programmable pins on our FPGA. This is my breadboard:
      </p>
      <Figure src={breadboard} alt="Lab 2 Circuit Breadboard" caption="Lab 2 Circuit Breadboard" narrow />

      <h2>Calculations</h2>
      <h3>Transistor Current through the Base:</h3>
      <p>
        The drop of the diode in the transistor is <Tex t="V_{BE} = 700 mV" />. Due to this drop, the Base is at <Tex t="2.6 V" /> and the
        collector is at <Tex t="3.3 V - 250 mV = 3.05 V" />. If our red 7-Segment-Display Diodes have a drop of <Tex t="1.8V" /> … and a safe
        current into our FPGA is around <Tex t="5 mA" /> so we can also see our diode light up. <Tex t="\frac{3.05 - 0}{5 * 10^{-3}} = 610 \Omega" />
        . So for our power driving resistors … we can safely use a <Tex t="610 \Omega" /> Resistor or larger.
      </p>
      <h3>Driving single LEDs</h3>
      <p>
        Since our single red LEDs have a drop of about <Tex t="1.8 V" />, <Tex t="\frac{3.3 V - 1.8 V}{10*10^{-3} A} = 100 \Omega" />.
      </p>
      <h3>Driving 7-Segment-Display</h3>
      <p>
        Since our 7-Segment-Display red LEDs have a drop of about <Tex t="1.8 V" />,{' '}
        <Tex t="\frac{3.1 V - 1.8 V}{5*10^{-3} A} = 260 \Omega" />. (From <Tex t="3.1 V" /> due to Transistor Collector).
      </p>

      <h2>Methods</h2>
      <p>
        I broke up the required tasks into different Verilog modules. In the following block diagram you can see each of my modules and how they
        fit together.
      </p>
      <Figure src={blockDiagram} alt="Block Diagram" caption="Block Diagram" narrow />
      <p>
        The modules can be found{' '}
        <a href="https://github.com/abe-3/E155-Microprocessors/tree/main/lab1/fpga/src/lab1_ar/source/src">here</a> in my github.
      </p>

      <h2>Schematic</h2>
      <p>The schematic for the circuit includes the FPGA, DIP switches, LEDs, and 7-segment display.</p>
      <Figure src={schematic} alt="Schematic" caption="Schematic" />

      <h2>AI Prototype</h2>
      <p>I used Gemini’s 2.5-Pro model for this section of the assignment.</p>
      <p>
        I prompted the AI with: “Write SystemVerilog HDL to time multiplex a single seven segment decoder (that decodes from four bits to a common
        anode seven segment display) to decode two sets of input bits and drive two sets of seven output bits.”.
      </p>
      <p>
        The AI-generated code was similar to my approach, splitting the design into a top-level module, a seven-segment decoder, and a multiplexing
        controller. It also instantiated a high-speed oscillator for timing, which I had to fix in my own implementation due to synthesis errors.
        The AI’s code provided a good reference for structuring the multiplexing clock logic and handling two sets of input bits. I can appreciate
        how it does everything in hex too to make things a bit more readable.
      </p>
      <p>
        For the next prompt: “Write SystemVerilog HDL to time multiplex a single seven segment decoder (that decodes from four bits to a common
        anode seven segment display) to decode two sets of input bits and drive two sets of seven output bits. Use the seven segment decoder and
        oscillator provided in the attached files.” It again did a good job that compiled and the logic looked like it would perform well upon
        upload.
      </p>

      <h2>Results</h2>
      <p>
        All lab requirements were met. Human eye cannot tell the flickering of my multiplexing at 60Hz. All combinations work with little to no
        bleed of lights or colors.
      </p>
    </Writeup>
  );
}
