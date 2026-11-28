import { Figure, Figures } from '@/components/writeup/Figure';
import { Tex } from '@/components/writeup/Tex';
import { Video } from '@/components/writeup/Video';
import { DataTable } from '@/components/writeup/DataTable';
import { Writeup, writeupMetadata } from '@/components/writeup/Writeup';
import back from './back.jpg';
import blockDiagram from './blockDiagram.jpg';
import board from './board.jpg';
import oscopeTrace from './oscope_trace.png';
import ribbonExtender from './ribbonExtender.jpg';
import schem from './schem.jpg';
import wavesLab from './waves_lab.png';
import wavesLeds from './waves_leds.png';
import wavesSeg from './waves_seg.png';

const href = '/e155/lab1';
export const metadata = writeupMetadata(href);

export default function Lab1() {
  return (
    <Writeup href={href} meta={<p>Hours spent on lab: 12 Hours</p>}>
      <h2>Overview</h2>
      <p>
        In this lab, the microcontroller and FPGA development board we will use for the continuation of this semester of E155 was soldered and
        assembled. We verified it was working correctly by uploading some demo code to make an onboard LED blink at <Tex t="1" /> Hz.
      </p>
      <p>
        The rest of the lab consisted of making some combinational logic to turn on onboard LEDs in addition to making another onboard LED blink at{' '}
        <Tex t="2.4" /> Hz and more combinational logic to display a digit in a 7-Segment-Display depending on the binary input. This is shown below.
      </p>
      <DataTable
        label="Lab 1 inputs, outputs and logic"
        columns={['Input', 'Output', 'Logic']}
        rows={[
          ['S[0:1]', 'Onboard Led 0', 'XOR'],
          ['S[2:3]', 'Onboard Led 1', 'AND'],
          [
            <>
              <Tex t="48" /> Mhz Oscillator
            </>,
            'Onboard Led 2',
            '2.4 Hz Blinking',
          ],
          ['S[0:6]', '7 Segment Display', 'Binary Decoder'],
        ]}
      />

      <h2>Hardware Setup</h2>
      <p>
        I followed the <a href="https://hmc-e155.github.io/lab/lab1/">Lab 1</a> guide for assembling and soldering my development board in addition
        to the <a href="https://hmc-e155.github.io/assets/doc/E155_v4_Dev_Board_BOM.html">interactive site</a>.
      </p>
      <Figures cols={3}>
        <Figure src={board} alt="Development Board" caption="MCU and FPGA Development Board" cols={3} />
        <Figure src={back} alt="Board Backside" caption="Board Backside View" cols={3} />
        <Figure src={ribbonExtender} alt="Ribbon Extender" caption="Ribbon Extender Connection" cols={3} />
      </Figures>

      <h2>Calculations</h2>
      <p>
        Assuming our 7 Segment Display LEDs have a drop of 2V and we want to restrict the current flow through the display to less than 20
        milliamps. Using Ohm’s Law: <Tex t="V = IR" /> we can rearrange to solve for resistance: <Tex t="R = \frac{V}{I}" />. Then plugging in our
        values: <Tex t="\frac{[3.3 V - 2 V] - 0 V}{20 \times 10^{-3} A} = 65 \Omega" />. So I will use a resistor larger than <Tex t="65 \Omega" />,
        the nearest size up stocked in the Engineering Stockroom being <Tex t="68 \Omega" />, restricting the current through the display to{' '}
        <Tex t="19" /> mA of current.
      </p>

      <h2>Methods</h2>
      <p>
        I broke up the required tasks into different Verilog modules. In the following block diagram you can see each of my modules and how they
        fit together.
      </p>
      <Figure src={blockDiagram} alt="Block Diagram" caption="Block Diagram" />
      <p>
        The modules can be found{' '}
        <a href="https://github.com/abe-3/E155-Microprocessors/tree/main/lab1/fpga/src/lab1_ar/source/src">here</a> in my github.
      </p>

      <h2>Schematic</h2>
      <p>The schematic for the circuit includes the FPGA, DIP switches, LEDs, and 7-segment display.</p>
      <Figure src={schem} alt="Schematic" caption="Schematic" />

      <h2>Simulations</h2>
      <p>
        I created a testbench for each of the modules I made. The testbenches loads testvectors that simulate all of the combinational logic of
        switches and LED and 7 Segment Display outputs against each other to make sure the outputs are what I expect when the module is run. You
        can see below my waveforms generated from my 3 simulations
      </p>
      <Figure src={wavesLab} alt="Top Level Module" caption="Top Level Module" />
      <Figures cols={2}>
        <Figure src={wavesLeds} alt="LED Module" caption="LED Module" cols={2} />
        <Figure src={wavesSeg} alt="7 Segment Display Module" caption="7 Segment Display Module" cols={2} />
      </Figures>
      <p>The top level module ran 16 tests with 0 errors !</p>

      <h2>Hardware Testing</h2>
      <Figure src={oscopeTrace} alt="Oscilloscope Trace of led[2] pin 42" caption="Oscilloscope Trace of led[2] pin 42" />
      <Video id="2ZfLwi56RN4" start={2} title="Lab 1 board running" />

      <h2>AI Prototype</h2>
      <p>I used Gemini’s 2.5-Pro model for this section of the assignment.</p>
      <p>
        I prompted the AI with: “Write SystemVerilog HDL to leverage the internal high speed oscillator in the Lattice UP5K FPGA and blink an LED at
        2 Hz. Take full advantage of SystemVerilog syntax, for example, using logic instead of wire and reg.”.
      </p>
      <p>
        Compiling the given code resulted in 1 error and 12 warnings: Error 35901063 Synthesis ERROR &lt;35901063&gt; -
        c:/users/abrah/onedrive/documents/lab1_ai/source/impl_1/lab1_ai.sv(21): instantiating unknown module SB_HFOSC. VERI-1063
        [lab1_ai.sv:21]
      </p>
      <p>
        It simply suggested I didn’t have the module installed but it was trying to access a oscillator not compatible with our board. I fixed the
        oscillator declaration for it then it compiled fine.
      </p>

      <h2>Results</h2>
      <p>
        All lab requirements were met. The E155 development board is fully assembled and operational, except for a broken ribbon cable connector
        that needs replacement. The FPGA is programmed with synthesized Verilog, successfully driving the LEDs and 7-segment display as specified.
        Both simulation and hardware tests confirm correct operation, with the 7-segment display showing all digits clearly and equally bright.
      </p>
    </Writeup>
  );
}
