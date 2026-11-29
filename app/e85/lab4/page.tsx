import { Code } from '@/components/writeup/Code';
import { Figure } from '@/components/writeup/Figure';
import { Writeup, writeupMetadata } from '@/components/writeup/Writeup';
import { game } from '../code';
import fsm from './fsm.png';
import rtl from './rtl.png';
import stateMachine from './state-machine.jpg';
import waves from './waves.jpg';

const href = '/e85/lab4';
export const metadata = writeupMetadata(href);

export default function Lab4() {
  return (
    <Writeup href={href} meta={<p>Spent 5 hours.</p>}>
      <h2>Overview</h2>
      <p>
        In this lab, we design a finite state machine in behavioral SystemVerilog and write a testbench that checks it. The FSM is an adventure
        game with seven rooms and one object, a sword, which I split into two FSMs: one for the rooms and one that tracks whether we have the
        sword.
      </p>
      <p>
        The game starts in the Cave of Cacophony. To win, you head east through the Twisty Tunnel and south to the Rapid River, then west to
        grab the Vorpal Sword from the Secret Sword Stash. With the sword you can pass east through the Dragon Den into the Victory Vault.
        Walking into the Dragon Den without it gets you devoured and tossed into the Grievous Graveyard. The game stays in the Graveyard or the
        Vault until it is reset.
      </p>

      <Figure src={fsm} alt="Hand-drawn state diagrams and state transition table for the room and sword FSMs" />
      <Code lang="game.sv">{game}</Code>
      <Figure src={rtl} alt="Quartus RTL Viewer schematic of the game module" caption="Quartus RTL Viewer" />
      <Figure src={stateMachine} alt="Quartus State Machine Viewer diagram and transition table" caption="Quartus State Machine Viewer" />
      <Figure src={waves} alt="Questa simulation waveforms for the game testbench" caption="Questa" />
      <p>Yes, the waveforms pass the testbench and match my expectation of winning then dying like my test vectors.</p>
    </Writeup>
  );
}
