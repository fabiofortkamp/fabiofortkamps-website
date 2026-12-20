---
title: packgen
summary: A Python tool that drives Blender rigid-body simulations to generate packings of hexagonal particles and save them as STL meshes.
role: Author
status: finished
startDate: 2025-02-17
endDate: "2026-10"
stack: [Python, Blender, pytest]
links:
  repo: https://github.com/cmt-dtu-energy/packgen
parent: dtu-postdoc
topics: [scientific-computing]
---

packgen reads a parameter file, runs the packing in Blender, and saves the
result as a `.blend` file, an STL mesh of the particles and a JSON copy of
the parameters with the random seed used, so a packing can be reproduced.
