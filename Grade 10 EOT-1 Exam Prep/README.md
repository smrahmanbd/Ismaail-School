# Grade 10 · End-of-Term 1 Study Hub

Revision site for five exam subjects. Each subject has:

- **Lessons** in plain words: the big idea, an everyday picture of it, what you must know, worked examples, common mistakes and a memory hook.
- **Animations** you can play with (sliders, menus, step buttons): 50 in total.
- **A 100-question quiz**: 30 easy, 50 medium, 20 hard. Every question shows the reason for the right answer after you choose.
- **Three model compare-and-contrast essays** for English (easy, medium, hard) with a highlighter for thesis, topic sentences, transition sentences and signal words, and an explanation of each paragraph (`data/english-essays.js`). Each of these is under 250 words. Three optional extended essays (about 500 words each, one per vocabulary set pg. 79, 88, 98) follow them. A colour-coded printable study guide (light tints, still readable in black and white) is in `english-essays-study-guide.html` and `english-essays-study-guide.pdf` (built by a script from the same essay data).
- **Lesson practice (written):** 3 easy, 3 medium and 3 hard written questions with answers for every lesson (351 in total, in `data/*-x.js`), each tagged with a Bloom level (Remember to Create).
- **30 written (non-multiple-choice) questions** per subject: a model answer, an intuitive “why” explanation, a step-by-step player for calculations and proofs, an optional read-aloud button, and a short silent video clip (49 clips in `vid/`, recorded from the animations).

| Subject | Exam | Scope |
|---|---|---|
| Biology | Sun 27 Dec 2026 | Inspire Biology: Module 7 (cell discovery and theory, plasma membrane, cellular transport), Module 8 (all lessons) |
| English | Mon 28 Dec 2026 | 20 vocabulary words (pg. 79, 88, 98, Unit 3 pg. 113), verb + object + infinitive, adverbs, conditionals, relative clauses, unseen comprehension, narrative and compare-and-contrast writing |
| Mathematics | Wed 30 Dec 2026 | Big Ideas Math Geometry: 3.5, 4.1, 4.2, 4.3, 4.5, 5.1, 5.2, 5.3, 5.4 |
| Physics | Thu 31 Dec 2026 | Inspire Physics: Module 7 (Lessons 1–2), Module 8 (Lessons 1–3), Module 9 (Lessons 1–2) |
| Chemistry | Sun 3 Jan 2027 | Inspire Chemistry: Module 9 The Mole, Module 10 Stoichiometry |

## Open it

**Website:** https://smrahmanbd.github.io/Ismaail-School/Grade%2010%20EOT-1%20Exam%20Prep/

**Offline:** download the repository (Code → Download ZIP), unzip, and open `index.html` inside this folder in a browser.

Quiz answers are saved only in the browser you use. Nothing is uploaded.

## Notes

- All explanations, passages and questions are original revision material. They do not replace the textbook, class notes, worksheets or Schoology assignments.
- The English skill pages (pg. 64, 75, 89) were not available when this was written, so the comprehension section practises the standard reading skills. Check those pages in the book.
- Chemistry uses these molar masses (g/mol): H 1.01, C 12.01, N 14.01, O 16.00, Na 22.99, Mg 24.31, Al 26.98, S 32.07, Cl 35.45, K 39.10, Ca 40.08, Fe 55.85, Cu 63.55. Use the periodic table given in the exam; the last digit may differ slightly.

## Files

```
index.html            hub page
subject.html          one page for every subject (?s=biology | english | math | physics | chemistry)
css/style.css         styles (light and dark)
js/core.js            animation stage and drawing helpers
js/app.js             lesson renderer and quiz engine
js/anim-*.js          animations for each subject
data/*-lessons.js     lesson text
physics-study-guide.* printable Physics study guide, HTML and PDF: formula sheet, 21 formulas with 63 worked examples, concepts, practice with answers
data/physics-formulas.js  Physics formula bank used by the formula lab (p_formula animation) and the guide; each worked example carries a check function
math-study-guide.*    printable Maths study guide, HTML and PDF (26 pages), built by a script from the lesson, proof, theorem and practice data
data/math-proofs.js   Maths: 12 two-column proofs and 26 theorems, postulates and properties (shown by the m_proof and m_thm animations)
data/*-w.js           written questions: {t: topic, q: question, a: model answer, w: why, s: steps, v: video/animation id, p: passage}
vid/*.mp4             short clips, one per animation (made with tools outside this repo)
data/*-q.js           quiz questions: [difficulty, topic, question, [correct, wrong, wrong, wrong], explanation]
```

To add or fix a question, edit the matching `data/*-q.js` file. The first option in each list is the correct one; the page shuffles the options when it shows them.
