import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'e85',
    title: 'Digital Electronics and Computer Engineering',
    short: 'Digital Electronics and Computer Engineering',
    row: 'embedded',
    org: 'E85',
    start: '2024-08',
    end: '2024-12',
    blurb:
      'In E85, we learned digital design from logic gates up to a processor. On an FPGA, I built an instruction decoder, an adventure game state machine and a 4-key music keyboard in SystemVerilog. Then we wrote C and assembly for a RISC-V microcontroller, including an airbag trigger tuned to fire as fast as possible, and finished by building and debugging a multicycle RISC-V processor in SystemVerilog.',
    parts: [
      { title: 'Lab 2: FPGA Tools and Combinational Logic Design', href: '/e85/lab2' },
      { title: 'Lab 4: Behavioral Verilog FSM', href: '/e85/lab4' },
      { title: 'Lab 5: Music Keyboard', href: '/e85/lab5' },
      { title: 'Lab 6: Linear Algebra in C on a Microcontroller', href: '/e85/lab6' },
      { title: 'Lab 9: Airbag Trigger', href: '/e85/lab9' },
      { title: 'Lab 11: Multicycle Processor', href: '/e85/lab11' },
    ],
    tags: ['SystemVerilog', 'RISC-V', 'C', 'Quartus', 'Questa'],
  },
  {
    id: 'e155',
    title: 'Microprocessor Systems: Design and Application',
    short: 'Microprocessor Systems: Design and Application',
    row: 'embedded',
    org: 'E155',
    start: '2025-08',
    end: '2025-12',
    result:
      'For the final project, we built DDRUM, a rhythm game with four piezo drum pads. I did all of the FPGA side in SystemVerilog: the game logic that scrolls notes down a 64×64 LED matrix, hit detection, the score display, debouncing for the pads and the SPI receiver for beats from the microcontroller. I also helped with the music, which the microcontroller streams from an SD card and plays through its DAC.',
    blurb:
      'In E155, we learned to build systems that pair an FPGA with a microcontroller, writing SystemVerilog and C in labs that went from a keypad scanner up to an AES encryption accelerator.',
    image: '/img/ddrum.jpg',
    links: [
      { kind: 'writeup', href: '/e155/ddrum' },
      { kind: 'video', href: 'https://www.youtube.com/watch?v=gT5HPUfdJN4' },
      { kind: 'code', href: 'https://github.com/abe-3/E155-Final-Project' },
    ],
    parts: [
      { title: 'Lab 1: FPGA and MCU Setup and Testing', href: '/e155/lab1' },
      { title: 'Lab 2: Multiplexed 7-Segment Display', href: '/e155/lab2' },
      { title: 'Lab 3: Keypad Scanner', href: '/e155/lab3' },
      { title: 'Lab 4: Digital Audio', href: '/e155/lab4' },
      { title: 'Lab 5: Interrupts', href: '/e155/lab5' },
      { title: 'Lab 6: The Internet of Things and Serial Peripheral Interface Learning', href: '/e155/lab6' },
      { title: 'Lab 7: The Advanced Encryption Standard', href: '/e155/lab7' },
      { title: 'Project Final Report: DDRUM', href: '/e155/ddrum' },
    ],
    tags: ['STM32', 'iCE40 FPGA', 'SystemVerilog', 'C', 'SPI', 'HUB75', 'AES'],
  },
  {
    id: 'qickemu',
    title: 'HRL Laboratories Clinic Project: QickEmu',
    short: 'HRL Laboratories Clinic Project: QickEmu',
    row: 'fpga',
    org: 'Harvey Mudd College Engineering Clinic',
    start: '2025-08',
    end: '2025-12',
    blurb:
      'Researchers at Fermilab developed an open source quantum control package, known as the Quantum Instrumentation Control Kit (QICK), which contains both software and firmware for conducting qubit experiments on the Xilinx RFSoC. Currently, debugging and testing is limited to the analog outputs of the RFSoC, and requires physical hardware and expensive test equipment to verify sequence accuracy. To address this, HRL Laboratories proposed creating an open-source software emulation of the QICK firmware using Verilator.',
    result:
      'I was on the digital subteam in the fall, getting QICK’s signal generator to run in Verilator. I translated its VHDL modules to SystemVerilog by hand, then formally verified each translation against the original with SymbiYosys, proving their outputs match for every input. I also wrote our own SystemVerilog versions of the Xilinx BRAM and FIFO IP, and checked them against Vivado’s with a random-input testbench that compares every output on every clock cycle.',
    links: [
      { kind: 'pdf', href: '/reports/qickemu-final-report.pdf' },
      { kind: 'code', href: 'https://github.com/hrl-labs-clinic-25-26/qick' },
    ],
    tags: ['SystemVerilog', 'VHDL', 'Verilator', 'SymbiYosys', 'Vivado', 'AXI'],
  },
  {
    id: 'e171',
    title: 'Dynamics of Elastic Systems',
    short: 'Dynamics of Elastic Systems',
    row: 'dynamics',
    org: 'E171',
    start: '2025-08',
    end: '2025-12',
    blurb:
      'In E171, we modeled a gantry crane carrying a hanging load as a two degree of freedom system. We derived the equations of motion with Newton’s laws and with Lagrange’s equations, linearized them for small swings, and used modal analysis to find the natural frequencies and mode shapes. Then we solved the full nonlinear equations numerically in MATLAB and compared them with the linear model in time and frequency, using FFTs and RMS error to see where the small-angle assumption stops holding.',
    links: [{ kind: 'pdf', href: '/reports/e171-gantry-trolley.pdf' }],
    tags: ['MATLAB', 'ode45', 'Lagrangian mechanics', 'Modal analysis', 'FFT'],
  },
  {
    id: 'makerspace',
    title: 'Makerspace Steward',
    short: 'Makerspace Steward',
    row: 'software',
    org: 'HMC Makerspace',
    start: '2024-08',
    end: '2025-12',
    blurb:
      'MAKE is the unified management application for HMC’s Makerspace. It handles inventory management and discovery, workshop scheduling and registration, tool checkout, shift scheduling, the steward proficiency program, student grant applications, and restock requests.',
    result:
      'As a steward, I worked shifts helping people in the Makerspace. I also worked on MAKE, its website. For v3, a rebuild in TypeScript throughout with a more object-oriented data model, I wrote the Python scripts that ported the v2 database to the new schema, turning old roles and shift availability into v3’s role and schedule records and pruning old accounts. I also built the inventory and quick transfer pages, redesigned the workshops page, added file upload and transfer, and reworked restock requests so they stopped glitching.',
    links: [
      { kind: 'site', href: 'https://make.hmc.edu/' },
      { kind: 'code', href: 'https://github.com/HMC-Makerspace/MAKE' },
    ],
    tags: ['TypeScript', 'React', 'HeroUI', 'Tailwind CSS', 'MongoDB', 'Express', 'Python'],
  },
  {
    id: 'workshops',
    title: 'Makerspace Workshops',
    short: 'Makerspace Workshops',
    row: 'embedded',
    teaching: true,
    org: 'HMC Makerspace',
    start: '2024-11',
    end: '2025-11',
    result:
      'I designed three electronics workshops from scratch, built so a beginner could finish one in a two-hour session, and taught each one to up to eight people at a time.',
    image: '/img/breadboard-watch.jpg',
    parts: [
      { title: 'Make a Piano, with push buttons (Nov 2024)' },
      { title: 'Make a Theremin, with ultrasonic sensors (Apr 2025)' },
      { title: 'Make a Breadboard Watch, with a tiny ATmega microcontroller, a 4-digit 7-segment display and its own power system (Nov 2025)' },
    ],
    tags: ['ATmega', 'Ultrasonic sensors', '7-segment display', 'Circuit design', 'Teaching'],
  },
  {
    id: 'raytheon',
    title: 'Raytheon (RTX)',
    short: 'Raytheon',
    row: 'fpga',
    org: 'Electrical Engineering Intern · Tewksbury, MA',
    start: '2026-05',
    end: '2026-08',
    result:
      'I emulated DDR3 and DDR4 memory on a Kintex UltraScale+ FPGA with Xilinx’s MIG IP, and built a traffic generator and a set of read and write sequences for it. I checked them in a Questa testbench, then ran combinations of them on Teradyne’s S9000 test station, sending serial commands and checking that the design reached the state I expected. I also validated I2C peripherals on production hardware, and wrote Python and pandas scripts to parse and plot test logs from thousands of devices, using chi-square tests to flag recurring failures and unstable test points.',
    tags: ['Kintex UltraScale+', 'Xilinx MIG', 'DDR3/DDR4', 'Questa', 'Python', 'pandas'],
  },
];
