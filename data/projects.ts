import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'e85',
    title: 'Digital Electronics and Computer Engineering',
    short: 'Digital Electronics and Computer Engineering',
    row: 'digital',
    org: 'E85',
    start: '2024-08', // ?
    end: '2024-12',
    blurb:
      'Design and implementation of digital systems. Topics include levels of abstraction, Boolean algebra, combinational logic, sequential logic, finite state machines, hardware description languages, computer arithmetic, C and assembly programming, embedded systems, and microarchitecture. Lab practices include simulation, prototyping, and debugging.',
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
    blurb:
      'This course teaches students how to practically realize complicated digital electronic systems, including FPGAs, microcontrollers and some chips of your own choosing. It culminates with a project where you decide what you want to build.',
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
      { title: 'Project Final Report', href: '/e155/ddrum' },
    ],
    tags: ['STM32', 'iCE40 FPGA', 'SystemVerilog', 'C', 'SPI', 'HUB75', 'AES'],
  },
];
