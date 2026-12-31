---
title: My DTU Postdoc
summary: Postdoctoral research at DTU Energy on packings of magnetic nanoparticles, simulated from particle packing to magnetic properties.
role: Postdoc researcher
status: finished
startDate: "2024-11-01"
endDate: 2026-10-31
stack: [Python, MATLAB, Blender]
featured: true
topics: [scientific-computing]
outputs:
  - type: talk
    title: Hysteresis curve computation on packings of multiple particles
    date: "2025"
  - type: dataset
    title: Dataset for Improving properties of packings of magnetic nanoparticles beyond their single-particle limits
    date: "2026-10"
    url: https://doi.org/10.11583/DTU.32346333
  - type: paper
    title: Improving properties of packings of magnetic nanoparticles beyond their single-particle limits
    date: "2026-12"
    url: https://doi.org/10.1016/j.jmmm.2026.174670
---

My research compared packings of hexagonal magnetic nanoparticles. Different
particle geometries have different properties and different trade-offs, and I
investigated whether mixing them can reach a better combination than any
single geometry.

I treated the research pipeline as software, with each step its own tool. I
generated the packings with [Blender](https://www.blender.org) rigid-body simulations
(packgen), split them into individual particles (stlextractor), and then
simulated them magnetically, in thousands of stochastic runs, in
[Python](https://www.python.org) and
[MATLAB](https://www.mathworks.com/products/matlab.html). The first two tools
are tested and versioned on GitHub.

The analysis code and the full simulation data behind the paper are public in
DTU Data, listed below as a dataset.
