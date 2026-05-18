---
title: "24-bit MIPS CPU with Python Assembler"
subtitle: "Logisim CPU Design and Assembly Tooling"
category: "Computer Architecture"
status: "Systems Project"
priority: 4
featured: false
stack:
  - Logisim
  - Python
  - MIPS
  - Assembly
links:
  github: "https://github.com/samirmahmud28/24-bit-mips-cpu"
visualMotif: "circuit"
coverImage:
  src: "/projects/mips-cpu/datapath.png"
  alt: "Logisim 24-bit MIPS datapath with instruction memory, register file, ALU control, and memory wiring."
  caption: "Full 24-bit MIPS-like datapath built in Logisim."
gallery:
  - src: "/projects/mips-cpu/datapath.png"
    alt: "Complete Logisim datapath for the 24-bit MIPS-like CPU."
    caption: "Complete datapath tying instruction memory, register file, ALU, control, and data memory together."
    emphasis: true
  - src: "/projects/mips-cpu/instruction-set.png"
    alt: "Instruction format table showing R-type, I-type, and J-type field lengths."
    caption: "Instruction formats used by the custom assembler."
  - src: "/projects/mips-cpu/register-file.png"
    alt: "Logisim register file module for the 24-bit MIPS-like CPU."
    caption: "Register file submodule."
  - src: "/projects/mips-cpu/alu.png"
    alt: "Logisim ALU module for the 24-bit MIPS-like CPU."
    caption: "ALU submodule."
  - src: "/projects/mips-cpu/alu-control-unit.png"
    alt: "Logisim ALU control unit module for decoding ALU operations."
    caption: "ALU control unit."
  - src: "/projects/mips-cpu/main-control-unit.png"
    alt: "Logisim main control unit module for CPU control signals."
    caption: "Main control unit."
summary: "My low-level systems project: a 24-bit MIPS-like CPU designed in Logisim with a Python assembler for generating machine code."
highlights:
  - "Designed a 24-bit MIPS-like CPU in Logisim."
  - "Built a Python assembler for parsing assembly instructions and generating machine code."
  - "Validated CPU behavior using sample assembly programs."
---

## Goal

This project is a low-level systems counterweight to the AI and web work in the portfolio. The goal was to design a 24-bit MIPS-like CPU in Logisim and pair it with a Python assembler that can translate sample assembly programs into machine code.

## What I focused on

The CPU design covers instruction execution in Logisim, while the assembler handles parsing and machine-code generation. The project connects architecture concepts with tooling, so programs can be written at the assembly level and tested against the simulated CPU.

## What it shows

This project shows comfort with lower-level computing concepts: instruction formats, assembly tooling, CPU behavior, and validation through small programs. It helps round out the portfolio beyond application-layer engineering.
