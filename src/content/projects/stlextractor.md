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

stlextractor identifies each prism's radius, axis, volume and other
parameters, so other programs can give particles different properties. It can
save each prism to its own STL file or write the whole packing to JSON from
the command line. It has a test suite and follows semantic versioning.
