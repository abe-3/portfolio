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
      <h2>Objective</h2>
      <p>
        The purpose of this lab is to learn to design a finite state machine using behavioral SystemVerilog, write your own self-checking
        testbench, and debug your design. In this lab you will design a Finite State Machine that implements an adventure game. You will write a
        testbench to apply inputs to play the game.
      </p>
      <p>
        The adventure game that you will be designing has seven rooms and one object (a sword). The game begins in the Cave of Cacophony. To win
        the game, you must first proceed east through the Twisty Tunnel and south to the Rapid River. From there, you will need to find a Vorpal
        Sword in the Secret Sword Stash to the west. The sword will allow you to pass east from the Rapid River through the Dragon Den safely into
        Victory Vault (at which point you have won the game). If you enter the Dragon Den without the Vorpal Sword, you will be devoured by a
        dangerous dragon and be tossed into the Grievous Graveyard (where the game ends with you dead). The game remains in the Graveyard or Vault
        until you reset it.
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
