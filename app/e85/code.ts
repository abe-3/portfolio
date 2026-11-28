// My E85 lab code, shown on the write-up pages.

export const decoder = String.raw`
module decoder(input logic ALUOp_1,ALUOp_0,funct3_2,funct3_1,funct3_0,op_5,funct7_5, output logic ALUControl_2, ALUControl_1, ALUControl_0 );

    //Declare internal logic signals
    //Hold onto the output of single gates
    logic z1,z2,z3;

    //Logic for ALUControl2 (output x)
    and a1(ALUControl_2, ALUOp_1,~ALUOp_0,~funct3_2,funct3_1,~funct3_0); //x = ALUOp_1 & ALUOp_0^ & cN & d & eN

    //Logic for ALUControl 1 (output y)
    and a2(ALUControl_1, ALUOp_1,~ALUOp_0,funct3_2,funct3_1); //y = a & bN & c & d

    //Logic for ALUControl 0 (output z)
    and a3(z1, ~ALUOp_1,ALUOp_0); //z1 = aN & b
    and a4(z2, ALUOp_1,~ALUOp_0,~funct3_0); //z2 = a & bN & eN
    and a5(z3, ~funct3_2,~funct3_1,op_5,funct7_5); //z3 = cN & dN & f & g
    or o1(z4, z3,funct3_1); //z4 = z3 + d
    and a6(z5, z2,z4); //z5 = z2 & z4
    or o2(ALUControl_0, z1,z5); //z = z1 + z5

endmodule
`;

export const game = String.raw`
module game (
    input logic clk,
    input logic reset,
    input logic N, S, E, W,
    output logic Win, Die);

    logic Sw, hasSword;

    swordFSM swordFSM1(clk, reset, Sw, hasSword);
    roomFSM roomFSM1(clk, reset, N, S, E, W, hasSword, Win, Die, Sw);

endmodule

module roomFSM (
    input logic clk,
    input logic reset,
    input logic N, S, E, W, hasSword,
    output logic Win, Die, Sw);

    // State Register States
    typedef enum logic [6:0] {S0,S1,S2,S3,S4,S5,S6} statetype;
    statetype state, nextState;

    // State Registers
    always_ff @(posedge clk, posedge reset)
        if (reset)   state <= S0;
        else           state <= nextState;

    // Next State Logic
    always_comb
        case (state)
            S0:    if (E)                    nextState = S1;
                    else                       nextState = S0;
            S1:    if (S)                    nextState = S2;
                    else if (W)              nextState = S0;
                    else                       nextState = S1;
            S2:    if (W)                    nextState = S3;
                    else if (E)              nextState = S4;
                    else                       nextState = S2;
            S3:    if (E)                    nextState = S2;
                    else                       nextState = S3;
            S4:    if (hasSword)           nextState = S5;
                    else                       nextState = S6;
            S5:                                nextState = S5;
            S6:                                nextState = S6;
            default:                          nextState = S0;
        endcase

    // Output Logic
    assign Sw = (state == S3);
    assign Win = (state == S5);
    assign Die = (state == S6);

endmodule

module swordFSM (
    input logic clk,
    input logic reset,
    input logic Sw,
    output logic hasSword);

    // State Register States
    typedef enum logic {noS, hasS} statetype;
    statetype state, nextState;

    // State Registers
    always_ff @(posedge clk, posedge reset)
        if (reset)   state <= noS;
        else           state <= nextState;

    // Next State Logic
    always_comb
        case (state)
            noS:   if (Sw)   nextState = hasS;
                    else       nextState = noS;
            hasS:              nextState = hasS;
            default:         nextState = noS;
        endcase

    // Output Logic
    assign hasSword = (state == hasS);

endmodule
`;

export const tone = String.raw`
// Abraham Rock
// E85 Lab 5

module tone(input logic clk, reset,
                 input logic [3:0] key,
                 input logic [3:0] octave,
                 output logic out);

    logic [15:0] p;
    logic [34:0] q;

    always_comb
         case (key)
             4'b1111: p = 0;   // all off
             4'b0111: p = 22575; // KEY3 is pressed
             4'b1011: p = 25200; // KEY2 is pressed
             4'b1101: p = 28300; // KEY1 is pressed
             4'b1110: p = 30000; // KEY0 is pressed
             4'b0011: p = 33740; // KEYS 3 and 2 are pressed at the same time
             4'b0101: p = 38000; // KEYS 3 and 1 are pressed at the same time
             4'b0110: p = 42300; // KEYS 3 and 0 are pressed at the same time
             4'b1001: p = 44990; // KEYS 2 and 1 are pressed at the same time
             4'b1010: p = 00000; // KEYS 2 and 0 are pressed at the same time
             4'b1100: p = 00000; // KEYS 1 and 0 are pressed at the same time
             default: p = 0;
         endcase

    always_comb
         case (octave)
             4'b0010: out = q[33];
             4'b0011: out = q[32];
             4'b0100: out = q[31];
             4'b0101: out = q[30];
             4'b0110: out = q[29];
             4'b0111: out = q[28];
             default: out = q[31];
         endcase

    always_ff @(posedge clk)
         if (reset)   q <= 0;
         else       q <= q + p;

endmodule
`;

export const matrix = String.raw`
// lab6_ar.c
// Abraham Rock, 10/12/2024
// Matrix operations

// 1) Spent 6 hours on this lab
// 2) ...
// 3) Code produces {2, 1, 0, 1, 0, -1} which is what we expected.
// 4) ... {2, 2, 3, 0}


#include <stdlib.h> // for malloc

// Add two m x n matrices and get an m x n sum: Y = A + B
// m is rows, n is columns, A is m x n, B is m x n, Y is m x n
void add(int m, int n, double *A, double *B, double *Y)
{
    int i, j;
    for (i = 0; i < m; i++)
    {
        for (j = 0; j < n; j++)
        {
            Y[j + i * n] = A[j + i * n] + B[j + i * n];
        }
    }
}

// Y = sa * A + sb * B
void linearcomb(int m, int n, double sa, double sb, double *A, double *B, double *Y)
{
    int i, j;
    for (i = 0; i < m; i++)
    {
        for (j = 0; j < n; j++)
        {
            Y[j + i * n] = sa * A[j + i * n] + sb * B[j + i * n];
        }
    }
}

// At = transpose(A). A is an m x n matrix, so At is an n x m matrix
void transpose(int m, int n, double *A, double *A_t)
{
    int i, j;
    for (i = 0; i < m; i++)
    {
        for (j = 0; j < n; j++)
        {
            A_t[i + j * m] = A[j + i * n];
        }
    }
}

// return 1 if all elements of A are equal to the corresponding elements of B, 0 otherwise
int equal(int m, int n, double *A, double *B)
{
    int i, j;
    for (i = 0; i < m; i++)
    {
        for (j = 0; j < n; j++)
        {
            if (A[j + i * n] != B[j + i * n])
                return 0;
        }
    }
    return 1;
}

// Y = A * B
// A is m1 x n1m2. B is n1m2 x n2 Y is m1 x n2
void mult(int m1, int n1m2, int n2, double *A, double *B, double *Y)
{
    int i, j, k;
    for (i = 0; i < m1; i++)
    {
        for (j = 0; j < n2; j++)
        {
            Y[j + i * n2] = 0;
            for (k = 0; k < n1m2; k++)
            {
                Y[j + i * n2] += A[i * n1m2 + k] * B[k * n2 + j];
                // Y[i + j * m1] += A[k * n1m2 + i] * B[j * n1m2 + k];
                // Y[j+i*n2] += A[k + i * n1m2] * B[j + k * n2]
            }
        }
    }
}

double dotproduct(int n, double a[], double b[])
{
    volatile int i;
    double sum = 0;
    for (i = 0; i < n; i++)
    {
        sum += a[i] * b[i];
    }
    return sum;
}

// The following functions and main() are provided for you
double *newMatrix(int m, int n)
{
    double *mat;
    mat = (double *)malloc(m * n * sizeof(double));
    return mat;
}

double *newIdentityMatrix(int n)
{
    double *mat = newMatrix(n, n);
    int i, j;
    for (i = 0; i < n; i++)
        for (j = 0; j < n; j++)
            mat[j + i * n] = (i == j);
    return mat;
}

// Inverts square matrix
// A is nxn, Y is nxn
int invert(int n, double *A, double *Y)
{
    int i, j, k;
    double rowFactor;
    for (i = 0; i < n; i++) // Increment through
    {
        if (A[i + i * n] == 1)
        {
            // Does nothing
        }
        else if (A[i + i * n] != 0)
        {
            rowFactor = A[i + i * n];
            for (j = 0; j < n; j++)
            {
                A[j + i * n] = A[j + i * n] / rowFactor;
                Y[j + i * n] = Y[j + i * n] / rowFactor;
            }
        }
        else if (A[i + i * n] == 0)
        {
            for (j = i + 1; j < n; j++)
            {
                if (A[i + j * n] != 0)
                {
                    for (k = 0; k < n; k++)
                    {
                        A[k + i * n] = A[k + i * n] + A[k + j * n];
                        Y[k + i * n] = Y[k + i * n] + Y[k + j * n];
                    }
                    rowFactor = A[i + i * n];
                    for (k = 0; k < n; k++)
                    {
                        A[k + i * n] = A[k + i * n] / rowFactor;
                        Y[k + i * n] = Y[k + i * n] / rowFactor;
                    }
                    break;
                }
            }
        }
        for (j = i + 1; j < n; j++)
        {
            rowFactor = A[i + j * n];
            for (k = 0; k < n; k++)
            {
                A[k + j * n] = A[k + j * n] - rowFactor * A[k + i * n];
                Y[k + j * n] = Y[k + j * n] - rowFactor * Y[k + i * n];
            }
        }
    }
    for (i = n - 2; i >= 0; i--)
    {
        for (j = i + 1; j < n; j++)
        {
            if (A[j + i * n] == 0)
            {
                continue;
            }
            else
            {
                rowFactor = A[j + i * n];
                for (k = 0; k < n; k++)
                {
                    A[k + i * n] = A[k + i * n] - rowFactor * A[k + j * n]; // idk man
                    Y[k + i * n] = Y[k + i * n] - rowFactor * Y[k + j * n]; // idk man
                }
            }
        }
    }
    double *c = newIdentityMatrix(n);
    int check = equal(n, n, c, A);
    return check;
}

int solve(int n, double *A, double *b, double *x)
{
    double *At = newMatrix(3, 3);
    double *AtA = newMatrix(3, 3);
    double *Atb = newMatrix(3, 3);

    // Step 1: Transpose A
    transpose(n, n, A, At);

    mult(n, n, n, At, A, AtA);
    mult(n, n, 1, At, b, Atb);

    if (!invert(n, AtA, AtA))
    {
        return 0;
    }
    mult(n, n, 1, AtA, Atb, x);

    return 1;
}

int main(void)
{
    double v1[3] = {4, 2, 1};                   // 1x3 vector
    double v2[3] = {1, -2, 3};                  // 1x3 vector
    double dp = dotproduct(3, v1, v2);          // compute v1 dot v2
    double m1[9] = {0, 0, 2, 0, 0, 0, 2, 0, 0}; // 3x3 matrix
    double *m2 = newIdentityMatrix(3);          // 3x3 identity matrix
    double *m3 = newMatrix(3, 3);               // 3x3 matrix
    double m4[6] = {2, 3, 4, 5, 6, 7};          // 3x2 matrix
    double *m5 = newMatrix(3, 2);               // 3x2 matrix
    double m6[6] = {6, 2, 5, 8, 2, 7};          // 2x3 matrix
    double *m7 = newMatrix(3, 2);               // 3x2 matrix
    double *m8 = newMatrix(3, 2);               // 3x2 matrix
    double expected[6] = {2, 1, 0, 1, 0, -1};   // expected result matrix
    int eq = 0;
    add(3, 3, m1, m2, m3);                   // m3= m1+m2
    mult(3, 3, 2, m3, m4, m5);               // m5= m3*m4 (3x2 result matrix)
    transpose(2, 3, m6, m7);                 // m7= m6^t
    linearcomb(3, 2, 1, 1 - dp, m5, m7, m8); // m8= 1*m5 + (1-dp)*m7
    // eq = equal(3, 2, m8, expected);          // check if m8 is as expected
    // return eq;                               // return 1 if so; 0 otherwise

    // Matrix A for the system of equations
    double A[16] = {
        3, 1, 1, 1,
        2, 3, 4, -1,
        -4, 0, 0, 1,
        0, 3, -2, 0};

    // Vector b for the system of equations
    double b[4] = {6, 12, 8, 0};

    // Solution vector x (to be computed)
    double x[4];

    // Solve the system A * x = b
    if (solve(4, A, b, x))
    {
        return 1;
    }
    return 0;
}
`;

export const triggerCheckAsm = String.raw`
// triggerCheck.S
// Abraham Rock
// 11-10-2024
.section .text
.align 2
.globl triggerCheck
.equ GPIO, 0x10012000 // Address for GPIO inputs (readable)
triggerCheck:
  addi sp, sp, -16  // Setup stack frame
  sw ra, 12(sp)     // Save return address
  li t2, GPIO     // Put address of GPIO2 register in t2
  lw t3, 0(t2)    // value at address
  li t0, 0x1      // sets t0 to be 01
  li t1, 0x2      // sets t1 to be 10
  and t0, t3, t0  // set t0 to be 1 if the value of pin 0 is 1
  and t1, t3, t1  // sets t1 to be 1 if the value of pin 1 is 1
  or t4, t0, t1
  li t5, 0x3
  beq t4, t5, high // if t4 is 11, go to high
fail:
  li t0, 0x4
  not t0, t0
  and t3, t3, t0
  j finish
high:
  li t0, 0x4
  or t3, t3, t0
finish:
  addi t2, t2, 0xC // Goes to the writable port register
  sw t3, 0(t2)
  lw ra, 12(sp)
  addi sp, sp, 16
  ret
`;

export const triggerCheckC = String.raw`
// lab9_ar.c
// Abraham Rock
// November 09, 2024
#include "EasyREDVIO_ThingPlus.h"
void triggerCheck(void) {
  while(1) {
    int trigger = digitalRead(0) & digitalRead(1);
    digitalWrite(2, trigger);
  }
}
int main(void) {
  pinMode(0, INPUT);
  pinMode(1, INPUT);
  pinMode(2, OUTPUT);
  triggerCheck();
}
`;

export const multicycle = String.raw`
// RISCVmulti.sv
// Abraham Rock
// December 4, 2024

module multicycleProcessor (input logic              clk, reset,
                                      output logic [31:0]   WriteData, DataAdr,
                                      output logic             MemWrite);

    logic [31:0] ReadData;

    RISCVMulti riscv(clk, reset, ReadData, MemWrite, WriteData, DataAdr);
    externalMemories  extmem(clk, WriteData, MemWrite, DataAdr, ReadData);

endmodule

module RISCVMulti(input logic              clk, reset,
                         input logic [31:0]    ReadData,
                         output logic             MemWrite,
                         output logic [31:0]   WriteData, DataAdr);

    logic              AdrSrc, Zero, IRWrite, PCWrite, RegWrite;
    logic [1:0]      ALUSrcA, ALUSrcB, ResultSrc, ImmSrc;
    logic [2:0]      ALUControl;
    logic [31:0]    Instr, Pc;

    multicycleController  mC(clk, reset,
                                      Instr[6:0], Instr[14:12], Instr[30],
                                      Zero, ImmSrc, ALUSrcA, ALUSrcB, ResultSrc,
                                      AdrSrc, ALUControl, IRWrite, PCWrite, RegWrite, MemWrite);

    datapath dp(clk, reset,
                     IRWrite, AdrSrc, PCWrite, RegWrite,
                     ResultSrc, ImmSrc, ALUControl, ALUSrcA, ALUSrcB, ReadData,
                     Zero, DataAdr, Instr, WriteData);

endmodule

module datapath(   input logic              clk, reset,
                         input logic              IRWrite, AdrSrc, PCWrite, RegWrite,
                         input logic [1:0]      ResultSrc, ImmSrc,
                         input logic [2:0]      ALUControl,
                         input logic [1:0]      ALUSrcA, ALUSrcB,
                         input logic [31:0]    ReadData,
                         output logic             Zero,
                         output logic [31:0]   Adr, Instr, WriteData);

    logic [31:0] Pc, OldPC, SrcA, SrcB, ALUOut, Data, ImmExt, A, ReadData1, ReadData2, ALUResult, Result;
    // PCNext is Result

    // Instr - Data Memory
    flopr_en #(32) ff1(clk, reset, PCWrite, Result, Pc);
    mux2       #(32) m2_1(Pc, Result, AdrSrc, Adr);

    flopr_en #(32) ff2(clk, reset, IRWrite, ReadData, Instr);

    RegFile           RF1(clk, RegWrite, Instr[19:15], Instr[24:20], Instr[11:7], Result, ReadData1, ReadData2);

    // SrcA Selector
    flopr_en #(32) ff3(clk, reset, IRWrite, Pc, OldPC);
    flopr      #(32) ff4(clk, reset, ReadData1, A);
    mux3       #(32) m3_1(Pc, OldPC, A, ALUSrcA, SrcA);

    // SrcB Selector
    Extend             e1(Instr[31:7], ImmSrc, ImmExt);
    flopr      #(32) ff5(clk, reset, ReadData2, WriteData);
    mux3       #(32) m3_2(WriteData, ImmExt, 'd4, ALUSrcB, SrcB);

    flopr      #(32) ff6(clk, reset, ReadData, Data);

    // Result Selector
    ALU         ALU(SrcA, SrcB, ALUControl, ALUResult, Zero);
    flopr      #(32) ff7(clk, reset, ALUResult, ALUOut);
    mux3       #(32) m3_3(ALUOut, Data, ALUResult, ResultSrc, Result);
endmodule

module externalMemories (input logic              clk,
                                  input logic [31:0]    WriteData,
                                  input logic              MemWrite,
                                  input logic [31:0]    A,
                                  output logic [31:0]   ReadData);

    logic [31:0] RAM[63:0];

    always_ff @(posedge clk)
        if (MemWrite) RAM[A[31:2]] <= WriteData;

    initial
        $readmemh("memfile.dat" ,RAM);

    assign ReadData = RAM[A[31:2]];
endmodule

module flopr #(parameter WIDTH = 8)
                    (input   logic                  clk, reset,
                     input   logic [WIDTH-1:0] d,
                     output logic [WIDTH-1:0] q);

   always_ff @(posedge clk, posedge reset)
      if (reset) q <= 0;
      else          q <= d;
endmodule

module flopr_en #(parameter WIDTH = 8)
                    (input   logic                  clk, reset, en,
                     input   logic [WIDTH-1:0] d,
                     output logic [WIDTH-1:0] q);

   always_ff @(posedge clk, posedge reset)
      if (reset)      q <= 0;
      else if (en)   q <= d;
endmodule

module mux2 #(parameter WIDTH = 8)
                  (input   logic [WIDTH-1:0] d0, d1,
                    input   logic                  s,
                    output logic [WIDTH-1:0] y);

   assign y = s ? d1 : d0;
endmodule

module mux3 #(parameter WIDTH = 8)
                  (input   logic [WIDTH-1:0] d0, d1, d2,
                    input   logic [1:0]          s,
                    output logic [WIDTH-1:0] y);

   assign y = s[1] ? d2 : (s[0] ? d1 : d0);
endmodule

module ALU(input   logic [31:0] a, b,
                 input   logic [2:0]   alucontrol,
                 output logic [31:0] result,
                 output logic           zero);

   logic [31:0] condinvb, sum;
   logic           sub;

   assign sub = (alucontrol[1:0] == 2'b01);
   assign condinvb = sub ? ~b : b; // for subtraction or slt
   assign sum = a + condinvb + sub;

   always_comb
      case (alucontrol)
        3'b000: result = sum;              // addition
        3'b001: result = sum;              // subtraction
        3'b010: result = a & b;           // and
        3'b011: result = a | b;           // or
        3'b101: result = sum[31];         // slt
        default: result = 0;
   endcase

   assign zero = (result == 32'b0);
endmodule

module RegFile(input   logic           clk,
                     input   logic           WE3,
                     input   logic [ 4:0] A1, A2, A3,
                     input   logic [31:0] WD3,
                     output logic [31:0] RD1, RD2);

   logic [31:0] rf[31:0];

   // three ported register file
   // read two ports combinationally (A1/RD1, A2/RD2)
   // write third port on rising edge of clock (A3/WD3/WE3)
   // register 0 hardwired to 0

   always_ff @(posedge clk)
      if (WE3) rf[A3] <= WD3;

   assign RD1 = (A1 != 0) ? rf[A1] : 0;
   assign RD2 = (A2 != 0) ? rf[A2] : 0;
endmodule

module Extend(input   logic [31:7] Instr,
                    input   logic [1:0]   ImmSrc,
                    output logic [31:0] ImmExt);

   always_comb
      case(ImmSrc)
                     // I-type
        2'b00:    ImmExt = {{20{Instr[31]}}, Instr[31:20]};
                     // S-type (Stores)
        2'b01:    ImmExt = {{20{Instr[31]}}, Instr[31:25], Instr[11:7]};
                     // B-type (Branches)
        2'b10:    ImmExt = {{20{Instr[31]}}, Instr[7], Instr[30:25], Instr[11:8], 1'b0};
                     // J-type (Jumps)
        2'b11:    ImmExt = {{12{Instr[31]}}, Instr[19:12], Instr[20], Instr[30:21], 1'b0};
        default: ImmExt = 32'bx; // undefined
      endcase
endmodule
// risc-v multicycle controller
// Abraham Rock
// 11/20/2024

module multicycleController (input logic clk,
    input logic reset,
    input logic [6:0] op,
    input logic [2:0] funct3,
    input logic funct7b5,
    input logic zero,
    output logic [1:0] immsrc,
    output logic [1:0] alusrca, alusrcb,
    output logic [1:0] resultsrc,
    output logic adrsrc,
    output logic [2:0] alucontrol,
    output logic irwrite, pcwrite,
    output logic regwrite, memwrite);

    mainFSM fsm(clk, reset, op, alusrca, alusrcb, resultsrc, pcupdate, branch, regwrite, memwrite, irwrite, adrsrc, aluop);

    ALUdecoder alu(op[5], aluop, funct3, funct7b5, alucontrol);

    assign pcwrite = ((branch & zero) | pcupdate);

    INSTRdecoder instr(op, immsrc);

endmodule

module mainFSM(input logic clk,
    input logic reset,
    input logic [6:0] op,
    output logic [1:0] alusrca, alusrcb, resultsrc,
    output logic pcupdate, branch, regwrite, memwrite, irwrite, adrsrc,
    output logic [1:0] aluop);

    // State Registers States
    typedef enum logic [3:0] {S0,S1,S2,S3,S4,S5,S6,S7,S8,S9,S10} stateType;
    stateType state, nextState;

    // State Registers
    always_ff @(posedge clk, posedge reset)
        if (reset)   state <= S0;
        else           state <= nextState;

    // Next State Logic
    always_comb
        case(state)
             S0:                                          nextState = S1;
             S1:
                 begin
                     case(op)
                         7'b0000011, 7'b0100011: nextState = S2;    // lw OR sw
                         7'b0110011:                  nextState = S6;    // R-type
                         7'b0010011:                  nextState = S8;    // I-type ALU
                         7'b1101111:                  nextState = S9;    // jal
                         7'b1100011:                  nextState = S10;   // beq
                         default:                       nextState = S1;
                     endcase
                 end
             S2:
                 begin
                     case(op)
                         7'b0000011:                  nextState = S3;    // lw
                         7'b0100011:                  nextState = S5;    // sw
                         default:                       nextState = S2;
                     endcase
                 end
             S3:                                          nextState = S4;
        S4:                                          nextState = S0;
        S5:                                          nextState = S0;

        S6:                                          nextState = S7;
        S7:                                          nextState = S0;
        S8:                                          nextState = S7;
        S9:                                          nextState = S7;
        S10:                                         nextState = S0;
        default:                                   nextState = S0;
    endcase

// Output Logic
always_comb
    begin
        adrsrc =      0;
        irwrite =    0;
        alusrca =    2'b00;
        alusrcb =    2'b00;
        aluop =       2'b00;
        resultsrc = 2'b00;
        pcupdate =   0;
        regwrite =   0;
        branch =      0;
        memwrite =   0;
        case(state)
             S0:
                 begin
                     adrsrc =      0;
                     irwrite =    1;
                     alusrca =    2'b00;
                     alusrcb =    2'b10;
                     aluop =       2'b00;
                     resultsrc = 2'b10;
                     pcupdate =   1;
                 end
             S1:
                 begin
                     alusrca =    2'b01;
                     alusrcb =    2'b01;
                     aluop =       2'b00;
                 end
             S2:
                 begin
                     alusrca =    2'b10;
                     alusrcb =    2'b01;
                     aluop =       2'b00;
                 end
             S3:
                 begin
                     resultsrc = 2'b00;
                 end
             S4:
                 begin
                     resultsrc = 2'b01;
                     regwrite =   1;
                 end
             S5:
                 begin
                     resultsrc = 2'b00;
                     adrsrc =      1;
                     memwrite =   1;
                 end
             S6:
                 begin
                     alusrca =    2'b10;
                     alusrcb =    2'b00;
                     aluop =       2'b10;
                 end
             S7:
                 begin
                         resultsrc = 2'b00;
                         regwrite =   1;
                     end
                 S8:
                     begin
                         alusrca =    2'b10;
                         alusrcb =    2'b01;
                         aluop =       2'b10;
                     end
                 S9:
                     begin
                         alusrca =    2'b01;
                         alusrcb =    2'b10;
                         aluop =       2'b00;
                         resultsrc = 2'b00;
                         pcupdate =   1;
                     end
                 S10:
                     begin
                         alusrca =    2'b10;
                         alusrcb =    2'b00;
                         aluop =       2'b01;
                         resultsrc = 2'b00;
                         branch =      1;
                     end
             endcase
        end
endmodule

module ALUdecoder(input logic op5,
    input logic [1:0] aluop,
    input logic [2:0] funct3,
    input logic funct7b5,
    output logic [2:0] alucontrol);

    // Modification of lab2 ...
    always_comb
        begin
             alucontrol[2] = aluop[1] & ~aluop[0] & funct3[2] & ~funct3[1] & ~funct3[0]; // slt
             alucontrol[1] = (aluop[0] & ~aluop[1]) | (aluop[1] & ~aluop[0] & funct3[2] & ~funct3[1] & ~funct3[0]); // subtract
             alucontrol[0] = (~aluop[1] & aluop[0]) | (aluop[1] & ~aluop[0] & ((funct3[2] & ~funct3[1] & funct3[0]) | (~funct3[2] & funct3[1] & ~funct3[0] & ~op5 & ~funct7b5))); // and, or, add
        end
endmodule

module INSTRdecoder( input logic [6:0] op,
                              output logic [1:0] immsrc);
    always_comb
        begin
           // Default
           immsrc = 2'b00;

           immsrc[1] <= (op == 7'b1100011) | (op == 7'b1101111); // beq or jal
           immsrc[0] <= (op == 7'b0100011) | (op == 7'b1100011); // sw or beq
        end
endmodule
`;
