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

`packgen` is a [Python](https://www.python.org) tool that reads a parameter
file, runs a packing simulation in [Blender](https://www.blender.org), and
saves the result as a `.blend` file, an STL mesh of the particles and a JSON
copy of the parameters with the random seed used, so a packing can be
reproduced.

It was the first software-engineering task I took on in my DTU postdoc: I
turned the scripts my collaborators had into a complete, working program,
tested with [pytest](https://docs.pytest.org).
