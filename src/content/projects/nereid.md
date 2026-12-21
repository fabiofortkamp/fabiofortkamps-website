---
title: Nereid
summary: A local-first task manager with task dependencies and Check/Finish repeats, the first app of the Neptuno family.
role: Author
status: active
startDate: 2026-11-25
stack: [TypeScript, Node.js, Ink, TinyBase, pnpm]
links:
  repo: https://github.com/fabiofortkamp/neptuno-nereid
featured: true
related: [website]
topics: [ai-assisted-engineering, productivity]
---

Nereid is the task manager I'm building for myself, because I'm obsessed with
productivity tools and task management.

I think the best task manager on the market today is
[OmniFocus](https://www.omnigroup.com/omnifocus), period, and I've been a
customer for more than a decade. But it still clashes with my way of thinking
(or is it the other way around?). Nereid follows OmniFocus's model of folders,
sequential and parallel projects, and defer and due dates, and adds two
things: a task can wait on several others across different projects, and a
repeating task can be checked (log this occurrence and repeat) or finished
(done for good).

Some time in 2026, as the idea of developing my own software in a professional
manner began to crystallize in my mind, I came up with _Neptuno_ as a name for
a task manager, possibly inspired by a visit to the Copenhagen Planetarium. I
now think of Neptuno as a suite of apps, each named after one of Neptune's
moons. Nereid is the first.

It is in its design phase: the domain model, glossary and architecture
decision records are written, and the stack above is the planned one, with
[TypeScript](https://www.typescriptlang.org) on [Node.js](https://nodejs.org).
Its development process, with domain docs, decision records and agent
instructions, is part of the work. I've been hugely inspired by Matt Pocock's
[skills](https://github.com/mattpocock/skills) and videos.
