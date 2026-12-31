---
title: MagTense contribution
summary: Build and CI tooling for MagTense, DTU's open-source micromagnetism and magnetostatics framework.
role: "Contributor: build system and CI"
status: finished
startDate: 2025-03-15
endDate: "2026-10"
stack: [Make, GitHub Actions, Bash, PowerShell, Conda]
links:
  repo: https://github.com/cmt-dtu-energy/MagTense
  site: https://www.magtense.org
parent: dtu-postdoc
topics: [scientific-computing, tooling]
---

MagTense is a micromagnetism and magnetostatics framework, with a Fortran and
[CUDA](https://developer.nvidia.com/cuda-toolkit) core and
[Python](https://www.python.org) and
[MATLAB](https://www.mathworks.com/products/matlab.html) interfaces.

My main contribution was its developer tooling. Its Python interface used to
take a multi-step manual install. A single `make python-interface` target now
builds the [Conda](https://docs.conda.io) environment and everything else from
scratch on Linux, with a [GitHub Actions](https://github.com/features/actions)
workflow to match. A one-shot Windows installer and Windows CI were handed over
as an open pull request.
