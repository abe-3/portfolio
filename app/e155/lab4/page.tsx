import { Card } from '@heroui/react';
import { Figure, Figures } from '@/components/writeup/Figure';
import { Tex } from '@/components/writeup/Tex';
import { Video } from '@/components/writeup/Video';
import { Writeup, writeupMetadata } from '@/components/writeup/Writeup';
import trace1000 from './1000Hz.png';
import trace500 from './500Hz.png';
import trace5000 from './5000Hz.png';
import breadboard from './breadboard.jpg';
import schematic from './schematic.jpg';

const href = '/e155/lab4';
export const metadata = writeupMetadata(href);

type Example = { name: string; d: string; pscRaw: string; pscCeil: string; arr: string; arrRound: string; fclk: string; error: string };

const examples: Example[] = [
  {
    name: '78 Hz (Eb2):',
    d: 'D = \\frac{80*10^6}{78} \\approx 1025641.03',
    pscRaw: '\\frac{1025641.03}{65536} - 1 \\approx 15.65 - 1',
    pscCeil: '16 - 1 = 15',
    arr: '\\frac{1025641.03}{15 + 1} \\approx 64102.56',
    arrRound: '64103',
    fclk: 'f_{clk} = \\frac{80*10^6 Hz}{PSC * ARR} = \\frac{80*10^6 Hz}{16 * 64103} \\approx 77.995',
    error: '\\frac{77.995 - 78}{78} \\approx -0.0064 \\%',
  },
  {
    name: '440 Hz (A4):',
    d: 'D = \\frac{80*10^6}{440} \\approx 181818.\\overline{18}',
    pscRaw: '\\frac{181818.\\overline{18}}{65536} - 1 \\approx 2.8 - 1',
    pscCeil: '3 - 1 = 2',
    arr: '\\frac{181818.\\overline{18}}{2 + 1} \\approx 60606.06',
    arrRound: '60606',
    fclk: 'f_{clk} = \\frac{80*10^6 Hz}{PSC * ARR} = \\frac{80*10^6 Hz}{181818} = 440.00044',
    error: '\\frac{440.00044 - 440}{440} = 0.0001 \\%',
  },
  {
    name: '1568 Hz (G6):',
    d: 'D = \\frac{80*10^6}{1568} \\approx 51020.41',
    pscRaw: '\\frac{51020.41}{65536} - 1 \\approx 0.77 - 1',
    pscCeil: '1 - 1 = 0',
    arr: '\\frac{51020.41}{0 + 1} \\approx 51020.41',
    arrRound: '51020',
    fclk: 'f_{clk} = \\frac{80*10^6 Hz}{PSC * ARR} = \\frac{80*10^6 Hz}{51021} \\approx 1567.97',
    error: '\\frac{1567.97 - 1568}{1568} \\approx -0.0019 \\%',
  },
];

const traces = [
  { src: trace500, freq: '500', error: '\\frac{497.22 - 500}{500} \\approx 0.56 \\%' },
  { src: trace1000, freq: '1000', error: '\\frac{994.1 - 1000}{1000} \\approx 0.59 \\%' },
  { src: trace5000, freq: '5000', error: '\\frac{4973.7 - 5000}{5000} \\approx 0.53 \\%' },
];

export default function Lab4() {
  return (
    <Writeup
      href={href}
      meta={
        <>
          <p>Hours spent on lab: 9 Hours</p>
          <p>
            Hours procrastinated: <Tex t="e^\infty" /> Hours
          </p>
        </>
      }
    >
      <h2>Overview</h2>
      <p>
        In this lab, we shift away from Hardware Description Language and our FPGA. We begin to make some set-up files for our Microcontroller{' '}
        <a href="https://www.st.com/resource/en/datasheet/stm32l432kc.pdf">STM32L432KCUx</a> to access its internal clock, GPIO clocks, and Timer
        clocks to generate electrical pulses and delays in the form of square waves.
      </p>
      <div className="grid gap-x-4 min-[600px]:grid-cols-2 [&>iframe]:mb-0">
        <Video id="wfF0zHeU3Zs" start={4} title="Beethoven - Für Elise" />
        <Video id="L42sbnQxEmw" start={5} title="Liszt - Un Sospiro" />
      </div>
      <Video id="pwttcgZwqZU" title="E155 Lab 4" />

      <h2>Hardware Setup</h2>
      <p>
        I followed figure 9-5 on the <a href="https://www.ti.com/lit/ds/symlink/lm386.pdf">LM386 datasheet</a> using the audio amplifier. To create
        my breadboard:
      </p>
      <Figure src={breadboard} alt="Breadboard" caption="Breadboard" narrow />

      <h2>Schematic</h2>
      <p>The schematic for the circuit includes the MCU, Piano switches, Push-Buttons, and the LM386 Audio Amplifier.</p>
      <Figure src={schematic} alt="Schematic" caption="Schematic" />

      <h2>Calculations</h2>
      <h3>Delay</h3>
      <p>Given the following formulas:</p>
      <ul>
        <li>
          <Tex t="f_{timer}=\frac{f_{clk}}{PSC+1}" />
        </li>
        <li>
          <Tex t="f_{reload}=\frac{f_{timer}}{ARR+1}" />
        </li>
        <li>
          <Tex t="T=\frac{PSC+1}{f_{clk}}\times (ARR+1)" />
        </li>
      </ul>
      <p>
        Hardcoding PSC for delay as 2500, we can use our first equation …{' '}
        <Tex t="f_{timer}=\frac{80 * 10^6 Hz}{2501} \approx 31987.2 Hz" />. We can then use our 3rd equation to see our minimum and maximum delay
        depending on what <Tex t="ARR" /> is set as as the incrementer.
      </p>
      <p>
        Minimum (ARR = 1): <Tex t="T=\frac{2501}{80 * 10^6 Hz}\times (2) \approx 62.5 \mu s" />.
      </p>
      <p>
        Maximum (ARR = 65635 = 0xFFFF): <Tex t="T=\frac{2501}{80 * 10^6 Hz}\times (65535) \approx 2.05 s" />.
      </p>

      <hr />

      <h3>Pulse Width Modulation</h3>
      <p>Given the following formula:</p>
      <ul>
        <li>
          <Tex t="f_{pwm}=\frac{f_{clk}}{(PSC+1)(ARR+1)}" />
        </li>
      </ul>
      <p>
        Minimum (largest PSC and ARR): <Tex t="f_{pwm}=\frac{80 * 10^6 Hz}{65535^2} \approx 18.627 mHz" />
      </p>
      <p>
        Maximum (smallest PSC and ARR): <Tex t="f_{pwm}=\frac{80 * 10^6 Hz}{2} = 40 MHz" />
      </p>
      <p>So let’s go through some examples to see how accurate our production is even with the rounding and integer division taking place.</p>

      {examples.map((ex) => (
        <div key={ex.name}>
          <p>
            <strong>{ex.name}</strong>
          </p>
          <p>
            <Tex t={ex.d} />.
          </p>
          <p>
            So my code would choose a PSC Value of <Tex t={ex.pscRaw} />.
          </p>
          <p>
            I use ceil to round numbers with a decimal of 0.5 or more to the next largest integer so we end up getting <Tex t={ex.pscCeil} />.
          </p>
          <p>
            It would then calculate a ARR Value of <Tex t={ex.arr} />.
          </p>
          <p>
            I use round to bring down numbers with a decimal of less than 0.5 to the next smallest integer getting us <Tex t={ex.arrRound} />.
          </p>
          <p>
            Then calculating <Tex t={ex.fclk} />.
          </p>
          <p>
            We have an error of <Tex t={ex.error} />.
          </p>
        </div>
      ))}

      <h2>Verification</h2>
      <Figures cols={3}>
        {traces.map((trace) => (
          <Figure key={trace.freq} src={trace.src} alt={`${trace.freq} Hz Oscilloscope Trace`} caption={`${trace.freq} Hz Trace`} cols={3}>
            <p className="mt-1.5 text-center text-sm text-muted">
              Percent Error = <Tex t={trace.error} />
            </p>
          </Figure>
        ))}
      </Figures>

      <h2>AI Prototype</h2>
      <p>
        This week I prompted Claude AI with “What timers should I use on the STM32L432KC to generate frequencies ranging from 220Hz to 1kHz?
        What’s the best choice of timer if I want to easily connect it to a GPIO pin? What formulae are relevant, and what registers need to be set
        to configure them properly?”. For additional context, I was able to upload the Datasheet and Reference Manual to the AI so it could
        potentially go through and not hallucinate registers.
      </p>
      <Card variant="secondary">
        <Card.Header>
          <Card.Title>Claude AI Response Summary</Card.Title>
        </Card.Header>
        <Card.Content className="typography-prose flex flex-col gap-3">
            <p>
              <strong>Recommended Timer:</strong> TIM2 (32-bit general-purpose timer)
            </p>
            <ul>
              <li>Best for 220Hz-1kHz range due to 32-bit counter flexibility</li>
              <li>4 channels available for PWM output</li>
              <li>Easy GPIO mapping via alternate functions</li>
            </ul>
            <p>
              <strong>Key Formula:</strong>
            </p>
            <pre>
              <code>f_output = f_timer / ((PSC + 1) × (ARR + 1))</code>
            </pre>
            <p>Where f_timer is typically 80 MHz, PSC is the prescaler value, and ARR is the auto-reload value.</p>
            <p>
              <strong>Essential Registers:</strong>
            </p>
            <ul>
              <li>
                <code>TIMx_PSC</code> - Prescaler (divides clock)
              </li>
              <li>
                <code>TIMx_ARR</code> - Auto-reload register (defines period)
              </li>
              <li>
                <code>TIMx_CCRx</code> - Capture/compare (sets duty cycle)
              </li>
              <li>
                <code>TIMx_CCMR</code> - Set to PWM mode (OCxM = 110 or 111)
              </li>
              <li>
                <code>TIMx_CCER</code> - Enable channel output
              </li>
              <li>
                <code>TIMx_CR1</code> - Enable counter
              </li>
            </ul>
            <p>
              <strong>Example (440Hz):</strong> With 80 MHz clock, PSC=79, ARR=2272 gives 440.05 Hz
            </p>
            <p>
              <strong>GPIO Connection:</strong> Configure pin alternate function per datasheet tables (e.g., PA0 = TIM2_CH1 with AF1)
            </p>
        </Card.Content>
      </Card>
      <p>
        I think it did a good job with this response. From my understanding of the reference manual, TIM2 is one of the more robust timers on our
        microcontroller and could definetley be used to produce a PWM signal.
      </p>

      <h2>Conclusion</h2>
      <p>
        The design worked as intended. You are able to trigger the given song: Fur Elise by the press of a button, and trigger my song of choice:
        Un Sospiro by clicking a switch.
      </p>
    </Writeup>
  );
}
