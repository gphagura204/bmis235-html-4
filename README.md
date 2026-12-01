# HTML-4: Formula Finder
**By:** Nihal (gphagura) · BMIS 235 · Path 2 (Full build)
**Live site:** https://bmis235-html-4.gphagura.workers.dev/

Study tools for ACCT 261 (Exam 2: Chapters 6 and 9) built around one problem: matching a word problem to the right formula. The problem statement and the "Did it work?" section are on the home page, in my own words.

## Pages
- `index.html`: the problem, links to every tool, and "Did it work?"
- `drill.html`: **Which Formula?** multiple choice on 17 word problems, with a list of your mix-ups at the end of each round.
- `match.html`: **Formula Match** pairs game, in rounds of formulas that get mixed up.
- `cards.html`: **Flashcards**, situation → formula; browse with Previous/Next and flip when you want.
- `clues.html`: **Clue Guide**, every formula with its clue words, examples, and a mix-ups table.

## Where the content comes from
`data.js` holds every formula and practice problem. All of it comes from the ACCT 261 Exam 2 study guide and the t-shirt company CVP packet. Every worked answer was recalculated from the packet's numbers (price $24, variable $18, fixed $1,200), and the operating leverage result matches the packet's own $4,800 → $5,400 example.

## What I decided vs what AI built
I chose the problem, picked which tools to build, and supplied the class material. Claude Code built the site and checked that it runs. I'm checking that the content matches my class material.
