# Launch facts: draft for Fabio's review

Agent-drafted facts for the launch (#6), to review in #7. Nothing here ships
until Fabio approves it. The eight launch **Projects** are already drafted as
content files in `src/content/projects/`. This file holds what has no home in
the content collections yet: the About page facts, a **Topic** proposal, and
the questions the sources couldn't answer.

Sources, in order of trust: Fabio's CV of December 2026, his Lattes CV of February 2019, his own
notes, the
GitHub repositories and their READMEs, and Crossref for the paper. Notes
written by an AI were used only to cross-check facts, never as wording.
Private and client work is described without names.

## About page: experience

Newest first. Dates from the CV unless marked.

| Years     | Role               | Where                                                                  | What, in one line                                                                                                                                                                      |
| --------- | ------------------ | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2024–2026 | Postdoc researcher | DTU Energy, Kgs. Lyngby, Denmark                                       | Simulated packings of magnetic nanoparticles; wrote packgen and stlextractor; modernised the build and CI of MagTense. Contract ended 31 October 2026 (Fabio's notes).                 |
| 2022–2024 | Research engineer  | POLO laboratories, Federal University of Santa Catarina (UFSC), Brazil | Developed and maintained simulation software for fluid flow and heat transfer, and a thermophysical property library, for an industrial partner. Started October 2022 (Fabio's notes). |
| 2020–2022 | Lecturer           | State University of Santa Catarina (Udesc), Joinville, Brazil          | Sole lecturer for five undergraduate courses: Refrigeration, Heat and Mass Transfer, Power Plants, Heat Engines, and Internal Combustion Engines.                                      |

Also in the CV, not in the issue's list (include them?):

| Years     | Role                      | Where                                      | What                                                                                                              |
| --------- | ------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| 2019–2020 | Postdoc researcher        | POLO laboratories, UFSC                    | Magnetic air-conditioning: coupled models of magnetic circuits and thermal regenerators, continuing the PhD work. |
| 2011      | Research assistant intern | Karlsruhe Institute of Technology, Germany | Built a domestic refrigeration system model, used as a design tool by an industrial partner.                      |

## About page: education

All three degrees in Mechanical Engineering from UFSC, Florianópolis,
Brazil.

| Years     | Degree                                  | Notes                                                                                                                                                                               |
| --------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2014–2019 | PhD in Mechanical Engineering           | Defended February 2019. Guest PhD student at DTU Energy, Risø campus, May–October 2017. Thesis: _Integrated Design of the Magnet-Regenerator Assembly for a Magnetic Refrigerator_. |
| 2012–2014 | Master's in Mechanical Engineering      | Thesis on foam formation in oil-refrigerant mixtures (Lattes).                                                                                                                      |
| 2006–2011 | Mechanical Engineer (bachelor's degree) | Academic exchange at the University of Porto, Portugal, 2009–2010 (Lattes).                                                                                                         |

## About page: papers and thesis

Built from the Outputs of all Projects, so at launch they are:

- Fortkamp, F. P., Insinga, A. R., Valentin, J. L., Christensen, M., &
  Bjørk, R. (2026). Improving properties of packings of magnetic
  nanoparticles beyond their single-particle limits. _Journal of Magnetism
  and Magnetic Materials_, 659, 174670.
  https://doi.org/10.1016/j.jmmm.2026.174670
- Fortkamp, F. P. (2019). _Integrated Design of the Magnet-Regenerator
  Assembly for a Magnetic Refrigerator_ (PhD thesis). UFSC.
  https://repositorio.ufsc.br/handle/123456789/215294

## Topic proposal

Pick a short list (four to six) in #7. Each line says what it would cover at
launch.

- **AI-assisted engineering**: this website, Nereid, the agent workflow.
- **Research software**: packgen, stlextractor, MagTense, the postdoc.
- **Scientific computing**: simulation and modelling, the PhD, the postdoc.
- **Magnetism**: the PhD (magnetic refrigeration) and the postdoc
  (nanoparticle packings).
- **Developer tools**: dotfiles, the command line, editors, build and CI.
- **Testing and CI**: MagTense, this website, packgen's tests.
- **Local-first software**: Nereid.
- **Productivity**: task management, Nereid, personal systems.

## Open questions for Fabio

1. **DTU postdoc start month.** The CV says only 2024, so
   `dtu-postdoc.md` says only `"2024"`.
2. **PhD start.** Lattes says 2014; a note says the research project ran
   2015–2019. `phd.md` uses 2014.
3. **End dates of packgen, stlextractor and MagTense.** Set to October 2026,
   when the postdoc ended. Change them if the work stopped earlier.
4. **Thesis link.** The issue asks for a public PDF. The UFSC repository
   record is public and holds the PDF (about 55 MB), but the site blocks
   automated access from outside UFSC, so the direct PDF link couldn't be
   checked. The record's URL is used instead.
5. **Engineering degree year.** Lattes says 2006–2011; the CV says 2012.
6. **"Lecturer" or "Adjunct Professor"** at Udesc? The issue says lecturer;
   the CV says Adjunct Professor.
7. **Older papers.** The CV counts 11 papers, for example the 2017
   _Journal of Magnetism and Magnetic Materials_ paper from the PhD. Should
   some become Outputs of My PhD, so they appear on the About page?
8. **The postdoc's dataset** (https://doi.org/10.11583/DTU.32346333) isn't a
   type of Output (thesis, paper, talk, poster), so it's only in the
   Project's text. Add a `dataset` Output type?
9. **Nereid's stack** is the planned one: the repository has no code yet.
