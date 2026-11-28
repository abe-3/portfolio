import { Code } from '@/components/writeup/Code';
import { Figure, Figures, Strip } from '@/components/writeup/Figure';
import { Writeup, writeupMetadata } from '@/components/writeup/Writeup';
import aesCoreWaves from './aes_core_waves.png';
import aesSpiWaves from './aes_spi_waves.png';
import blockDiagram from './block_diagram.jpg';
import coreKeyWaves from './core_key_waves.png';
import coreRoundLogicWaves from './core_round_logic_waves.png';
import coreSubbytesWaves from './core_subbytes_waves.png';
import CTLA01 from './CTLA01.jpg';
import CTLA02 from './CTLA02.jpg';
import CTLA03 from './CTLA03.jpg';
import CTLA04 from './CTLA04.jpg';
import CTLA05 from './CTLA05.jpg';
import CTLA06 from './CTLA06.jpg';
import CTLA07 from './CTLA07.jpg';
import CTLA08 from './CTLA08.jpg';
import KEYLA01 from './KEYLA01.jpg';
import KEYLA02 from './KEYLA02.jpg';
import KEYLA03 from './KEYLA03.jpg';
import KEYLA04 from './KEYLA04.jpg';
import KEYLA05 from './KEYLA05.jpg';
import KEYLA06 from './KEYLA06.jpg';
import KEYLA07 from './KEYLA07.jpg';
import KEYLA08 from './KEYLA08.jpg';
import PTLA01 from './PTLA01.jpg';
import PTLA02 from './PTLA02.jpg';
import PTLA03 from './PTLA03.jpg';
import PTLA04 from './PTLA04.jpg';
import PTLA05 from './PTLA05.jpg';
import PTLA06 from './PTLA06.jpg';
import PTLA07 from './PTLA07.jpg';
import PTLA08 from './PTLA08.jpg';
import PTLA09 from './PTLA09.jpg';

const href = '/e155/lab7';
export const metadata = writeupMetadata(href);

const plainText = [PTLA01, PTLA02, PTLA03, PTLA04, PTLA05, PTLA06, PTLA07, PTLA08, PTLA09].map((src, i) => ({ src, alt: `Plain Text Trace ${i + 1}` }));
const key = [KEYLA01, KEYLA02, KEYLA03, KEYLA04, KEYLA05, KEYLA06, KEYLA07, KEYLA08].map((src, i) => ({ src, alt: `Key Trace ${i + 1}` }));
const cipherText = [CTLA01, CTLA02, CTLA03, CTLA04, CTLA05, CTLA06, CTLA07, CTLA08].map((src, i) => ({ src, alt: `Cipher Text Trace ${i + 1}` }));

const firstResponse = String.raw`
// aes_keyexp_round.sv
// Combinational per-round AES-128 KeyExpansion
// Assumes SUBWORD and ROTWORD are provided elsewhere.
// Produces next 128-bit round key from previous 128-bit round key and round number.
//
// Reference: FIPS-197 Algorithm 2 (KEYEXPANSION) and Table 5 (Rcon).

module aes_keyexp_round #(
    parameter int AES_NK = 4   // only AES_NK==4 (AES-128) is implemented here
) (
    input  logic [127:0] prev_key,   // previous round key: {w0, w1, w2, w3} (big-endian word order)
    input  logic [3:0]   round_idx,  // round index (1..10 for AES-128). round_idx==0 -> next_key = prev_key (default)
    output logic [127:0] next_key
);

    // Rcon table (words): index 1..10 valid for AES-128
    localparam logic [31:0] RCON [1:10] = '{
        32'h01000000, 32'h02000000, 32'h04000000, 32'h08000000,
        32'h10000000, 32'h20000000, 32'h40000000, 32'h80000000,
        32'h1b000000, 32'h36000000
    };

    // Word extraction (big-endian grouping)
    logic [31:0] w0, w1, w2, w3;
    assign {w0, w1, w2, w3} = prev_key; // prev_key[127:96] = w0, [95:64]=w1, [63:32]=w2, [31:0]=w3

    // External helpers (assumed implemented elsewhere).
    // Provide prototypes so synthesis/simulation tools know the calls exist.
    // Replace these with module/task calls if your implementation exposes them differently.
    function automatic logic [31:0] SUBWORD(input logic [31:0] in_word);
        // implemented elsewhere; prototype only
    endfunction

    function automatic logic [31:0] ROTWORD(input logic [31:0] in_word);
        // implemented elsewhere; prototype only
    endfunction

    // Internal temps / outputs
    logic [31:0] temp, nw0, nw1, nw2, nw3;

    // Combinational expansion logic (AES-128/Nk==4)
    always_comb begin
        // Default: pass-through if round_idx == 0
        if (AES_NK != 4) begin
            // Not implemented for Nk != 4 in this module.
            // Output zeros to make behavior deterministic; caller should not use this for Nk != 4.
            next_key = '0;
        end else if (round_idx == 0) begin
            next_key = prev_key;
        end else begin
            // temp = SUBWORD(ROTWORD(w3)) XOR Rcon[round_idx]
            // round_idx range check: clamp 1..10 for AES-128
            int rindex = (round_idx < 1) ? 1 : (round_idx > 10) ? 10 : round_idx;
            temp = SUBWORD(ROTWORD(w3)) ^ RCON[rindex];

            // w4 = w0 ^ temp
            nw0 = w0 ^ temp;
            // w5 = w1 ^ w4
            nw1 = w1 ^ nw0;
            // w6 = w2 ^ w5
            nw2 = w2 ^ nw1;
            // w7 = w3 ^ w6
            nw3 = w3 ^ nw2;

            next_key = {nw0, nw1, nw2, nw3};
        end
    end
endmodule
`;

const pseudocode = String.raw`
i = 0
while i < Nk do
    w[i] <- key[4*i..4*i+3]
    i <- i+1
end while
while i <= 4 * Nr + 3 do
    temp <- w[i-1]
    if i mod Nk = 0 then
        temp <- module1(module2(temp)) (+) Rcon[i/Nk]
    else if Nk > 6 and i mod Nk = 4 then
        temp <- module1(temp)
    end if
    w[i] <- w[i-Nk] (+) temp
    i <- i + 1
end while
return w
`;

const secondResponse = String.raw`
module KeyExpansion #(
    parameter int Nk = 4,              // number of key words
    parameter int Nr = 10              // number of rounds
)(
    input  logic [32*Nk-1:0] key,      // input key (Nk words)
    input  logic [31:0]       Rcon   [0:((4*Nr+3)/Nk)],
    output logic [32*(4*Nr+4)-1:0] w   // expanded key words
);

    // Intermediate array of words
    logic [31:0] w_array [0:(4*Nr+3)];
    logic [31:0] temp;
    logic [31:0] mod1_out, mod2_out;

    // Modules (instantiated once, used combinationally)
    module1 u_mod1 (.in(temp), .out(mod1_out));
    module2 u_mod2 (.in(temp), .out(mod2_out));

    // Initial Nk words come directly from key
    genvar i;
    generate
        for (i = 0; i < Nk; i++) begin
            assign w_array[i] = key[32*i +: 32];
        end
    endgenerate

    // Iteratively expand key schedule
    always_comb begin
        for (int j = Nk; j <= 4*Nr + 3; j++) begin
            temp = w_array[j-1];
            if ((j % Nk) == 0) begin
                temp = mod1_out ^ Rcon[j/Nk];
            end
            else if ((Nk > 6) && ((j % Nk) == 4)) begin
                temp = mod1_out;
            end
            w_array[j] = w_array[j-Nk] ^ temp;
        end
    end

    // Flatten w_array to output vector
    generate
        for (i = 0; i <= 4*Nr + 3; i++) begin
            assign w[32*i +: 32] = w_array[i];
        end
    endgenerate
endmodule
`;

export default function Lab7() {
  return (
    <Writeup href={href} meta={<p>Hours spent on lab: 12 Hours</p>}>
      <h2>Overview</h2>
      <p>
        After learning SPI Communication in Lab 6, we are returning back to System Verilog and our FPGA to incorporate our new learned skill to
        have them communicate. Our Microcontroller will act as the host, sending a 128-bit plaintext message and a 128-bit key via SPI. Our FPGA
        performs a very complex sequence of operations to function as a 128-bit AES encryption hardware accelerator. The FPGA receives the inputs,
        computes the encryption, and transmits the resulting ciphertext back to the microcontroller for verification.
      </p>

      <h2>Block Diagram</h2>
      <p>
        The block diagram for the hardware involves a top-level module (aes_starter) which instantiates the provided SPI interface and the custom
        aes_core module.
      </p>
      <p>
        Due to synthesis constraints, the logic is too large to implement all encryption rounds as one giant block of combinational logic.
        Therefore, the aes_core must be designed to perform the rounds sequentially. This architecture is partitioned into a datapath and a
        controller.
      </p>
      <p>
        Controller: A Finite State Machine (FSM) that generates the control signals to manage the flow of data through the datapath. It sequences
        the 10 rounds of encryption, asserts the correct multiplexer select signals, and manages register enables. The FSM must account for the
        one-cycle latency of the sbox synchronous RAM lookup.
      </p>
      <p>
        Datapath: Consists of registers to hold the 128-bit intermediate state and the round key. It includes multiplexers and the combinational
        logic blocks for the four main AES transformations:
      </p>
      <ul>
        <li>sbox: The provided byte-substitution module (using sbox.txt).</li>
        <li>ShiftRows: A combinational wire-shuffling module.</li>
        <li>MixColumns: The provided Galois field arithmetic module.</li>
        <li>AddRoundKey: A bitwise XOR operation.</li>
      </ul>
      <p>
        The controller dictates when the state register is loaded and which transformation’s output is fed back as the next input, iterating until
        the final ciphertext is produced and ready for SPI transmission.
      </p>
      <Figure src={blockDiagram} alt="Block Diagram" caption="Block Diagram" />

      <h2>Simulation Verification</h2>
      <p>For my 4 custom modules to implement AES Encryption, you can see my verification of each of them:</p>
      <Figure src={aesSpiWaves} alt="Top Level SPI Testbench" caption="Top Level SPI Testbench" />
      <Figure src={aesCoreWaves} alt="Main Core Module Testbench" caption="Main Core Module Testbench" />
      <Figures cols={3}>
        <Figure src={coreKeyWaves} alt="Key Expansion Testbench" caption="Key Expansion Testbench" cols={3} />
        <Figure src={coreRoundLogicWaves} alt="Round Logic Testbench" caption="Round Logic Testbench" cols={3} />
        <Figure src={coreSubbytesWaves} alt="Subbytes Testbench" caption="Subbytes Testbench" cols={3} />
      </Figures>

      <h2>Hardware Verification</h2>
      <p>
        Connecting the SPI data pins to the oscilloscope logic analyzer and running a SPI function like our temperature read function, we can
        visualize the command signals, SPI output, and encrypted words being sent to and from the FPGA.
      </p>
      <h3>Plain Text - Logic Analyzer Trace</h3>
      <Strip images={plainText} />
      <h3>Key - Logic Analyzer Trace</h3>
      <Strip images={key} />
      <h3>Cipher Text - Logic Analyzer Trace</h3>
      <Strip images={cipherText} />

      <h2>AI Prototype</h2>
      <p>
        This week I prompted ChatGPT with “Write SystemVerilog HDL to implement the KeyExpansion logic described in the FIPS-197 uploaded document.
        The module should be purely combinational, using the previous key and current round number to calculate the next key. Assume other required
        modules (SubWord and RotWord) are already implemented.” For additional context, I provided the NIST AES Specifications.
      </p>
      <Code lang="systemverilog">{firstResponse}</Code>
      <p>
        The AI did pretty bad this week. The logic and sequence makes sense, however, it already is far too big to upload to our Upduino FPGA,
        likely because of the 96 XOR operations happening in parallel and the large functions it is declaring.
      </p>
      <p>We can continue and see how the same LLM will perform for the same task with a new prompt: “Write SystemVerilog HDL to implement the following logic:</p>
      <Code lang="pseudocode">{pseudocode}</Code>
      <p>
        Assume module1 and module2 are existing modules that can be instantiated. (+) refers to XOR. Unwrap the loop in the provided pseudo code so
        it uses the previous iterations output to generate the new iteration.
      </p>
      <p>Do not use any existing knowledge of the AES specifications in your answer.”</p>
      <p>It produces the following:</p>
      <Code lang="systemverilog">{secondResponse}</Code>
      <p>
        Similarily to last time, this module is extremely expensive. ChatGPT is mindlessly running a lot of for loops many times more than
        necessary creating a lot fo extra hardware.
      </p>

      <h2>Conclusion</h2>
      <p>
        The design worked as intended. Our top level testbench passes with no errors and successfully returns the decrypted word.
      </p>
    </Writeup>
  );
}
