# KHDL Holographic Architecture — Holographic Resonance Medium

This directory houses the formal **KHDL (Kannaka Holographic Development Language)** source programs defining the foundational modules of the Holographic Resonance Medium (HRM) and applications within, including acoustic resonators, holographic wave interference lattices, and Plant 7 SCADA safety bounds.

KHDL is a domain-specific programming language created for developing the Holographic Resonance Medium: declaring 3D spatial wave registers, chiral phase loops, harmonic overtones, associative holographic memory interfaces, and verifiable safety guarantees.

## Modules

| File | Module Name | Description |
|---|---|---|
| `hrm_lattice_core.khdl` | `hrm_lattice_core` | 3D volumetric wave interference register, chiral PLL, associative phase-conjugate memory readout, and cryptographic hash attribution. |
| `crystal_resonator.khdl` | `crystal_resonator` | Chiral crystal acoustic synthesizer, Solfeggio overtone generators (1.0, 1.618 golden ratio, 2.0), and diffraction peak indexing. |
| `scada_plant7_interface.khdl` | `scada_plant7_interface` | Plant 7 hydro-turbine controller with hard bounded wage ceiling ($\le$ 60 credits/hour) and mechanical overpressure safety cut-offs. |

## Building and Simulation

KHDL programs are compiled, simulated, and deployed within the HRM runtime on a workstation with the native KHDL toolchain installed.

```bash
# Verify KHDL program syntax and validate holographic register bindings
khdl lint khdl/*.khdl

# Compile and synthesize the HRM Lattice Core program
khdl build --top kannaka.hrm.core.hrm_lattice_core --target hrm-lattice-engine

# Run the holographic testbench simulation
khdl sim --testbench tests/tb_hrm_lattice.khdl --waveform wave_dump.vcd
```

*(Note: The browser WebContainer environment runs the React & WebGL interactive studio, while native holographic compilation and formal verification are executed on your workstation with the commands above).*