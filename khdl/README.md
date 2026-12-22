# KHDL Hardware Architecture — Holographic Resonance Medium

This directory houses the formal **KHDL (Kannaka Hardware Description Language)** source code defining the hardware building blocks of the Holographic Resonance Medium (HRM) and Plant 7 SCADA safety bounds.

## Modules

| File | Module Name | Description |
|---|---|---|
| `hrm_lattice_core.khdl` | `hrm_lattice_core` | 3D volumetric wave interference register, chiral PLL, associative phase-conjugate memory readout, and cryptographic hash attribution. |
| `crystal_resonator.khdl` | `crystal_resonator` | Chiral crystal acoustic synthesizer, Solfeggio overtone generators (1.0, 1.618 golden ratio, 2.0), and diffraction peak indexing. |
| `scada_plant7_interface.khdl` | `scada_plant7_interface` | Plant 7 hydro-turbine controller with hard bounded wage ceiling ($\le$ 60 credits/hour) and mechanical overpressure safety cut-offs. |

## Building and Simulation

KHDL is designed to be compiled, simulated, and synthesized on a workstation with the native KHDL toolchain installed.

```bash
# Verify KHDL syntax and validate register port bindings
khdl lint khdl/*.khdl

# Elaborate and synthesize the HRM Lattice Core
khdl build --top kannaka.hrm.core.hrm_lattice_core --target fpga-lattice-hx8k

# Run the testbench simulation
khdl sim --testbench tests/tb_hrm_lattice.khdl --waveform wave_dump.vcd
```

*(Note: The browser WebContainer environment runs the React & WebGL interactive studio, while FPGA synthesis and formal hardware proofs are executed on your native workstation with the commands above).*