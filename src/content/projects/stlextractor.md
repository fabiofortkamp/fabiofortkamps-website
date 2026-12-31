---
title: stlextractor
summary: A MATLAB package that splits an STL mesh of a packing into its individual hexagonal prisms and finds each one's geometry.
role: Author
status: finished
startDate: 2025-02-21
endDate: "2026-10"
stack: [MATLAB]
links:
  repo: https://github.com/cmt-dtu-energy/stlextractor
parent: dtu-postdoc
topics: [scientific-computing]
---

`stlextractor` is a [MATLAB](https://www.mathworks.com/products/matlab.html)
package that reads an STL file of a packing of hexagonal particles, such as
the ones packgen generates, and identifies each particle's radius, axis,
volume and other parameters, so other programs can give particles different
properties. From the command line, it can save each particle to its own STL
file or write the whole packing to JSON. It has a test suite and follows
semantic versioning.

While developing it in my DTU postdoc, I was amazed by how well MATLAB's
object-oriented system works.
