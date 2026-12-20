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

MagTense has a Fortran and CUDA core with Python and MATLAB interfaces. Its
Python interface used to take a multi-step manual install. A single
`make python-interface` target now builds the Conda environment and
everything else from scratch on Linux, with a GitHub Actions workflow to
match. A one-shot Windows installer and Windows CI were handed over as an
open pull request.
