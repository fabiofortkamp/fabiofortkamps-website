# The site looks like an engineering data sheet, in a wide frame

The site uses the "Data sheet" look: IBM Plex Sans and Mono, cool greys with
a teal accent, spec-sheet key/value labels, status lights, axis-tick section
rules and a dated Post log, laid out in a 64rem frame with running text kept
at a 44rem measure. Plex is an engineering typeface, and these devices come
from the same engineering world as Fabio's research and software work, so
the look says what the site is about before any text is read.

It was chosen from throwaway prototypes of the home page (issue #4). On
2026-11-27, out of three directions, the first pick was A's structure with
B's palette and type. On 2026-12-09, during the PR #13 review, Fabio found
the 46rem column left too much empty space on a desktop screen. Wider
variants followed; he liked the wide frame but none of the display faces
tried, and then chose H, B's own structure in the wide frame: "I like
everything about H".

## Considered Options

- A, "Paper and figures": the page reads like a paper, with the pitch as an
  abstract, Featured Projects as captioned figures, other projects in a
  ruled table and Posts as a numbered reference list. Newsreader serif, warm
  paper colours, brick-red accent. Chosen first (structure only), then
  replaced by H.
- C, "Field lines": editorial, with a large serif name over faint dipole
  field lines and Featured Projects as a big-type index. Instrument Serif
  and Sans, magnet-blue accent.
- D–F (and D2–D4): the 64rem frame with a display face for headings
  (Fraunces, Bodoni Moda, Bricolage Grotesque, Newsreader, Source Serif 4).
  None of the faces fit.
- G: the wide frame in Plex only, with A's structure. Compared side by side
  with H, which won.

The prototypes are kept on the `prototype/visual-direction` (A–C) and
`prototype/wide-frame-plex` (D–H) branches.

## Consequences

There is no separate display face: Plex Sans sets headings and text, and
Plex Mono the data-sheet parts. The pages built in step 5 (issue #5) carry
B's remaining devices: project cards with key/value specs and status
lights, axis-tick section rules with numbered labels ("01 Featured
projects"), the dated Post log, and wide figures. The rules for applying
the look are in `AGENTS.md` under "Styling".
