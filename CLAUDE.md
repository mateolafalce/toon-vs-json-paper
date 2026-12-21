# CLAUDE.md

Archival repo for the preprint "TOON vs. JSON: A Mathematical Evaluation of Byte Efficiency in Structured Data" (Mateo Lafalce, UTN-FRLP, November 2025, DOI `10.13140/RG.2.2.35929.58726`). It holds the LaTeX source, the compiled PDF, citation metadata, a script that reproduces the appendix byte counts, and a GitHub Pages landing page built for Google Scholar indexing.

## Layout

- `paper/toon_vs_json.tex`: compilable source. `paper/toon_vs_json.pdf`: its output.
- `paper/toon_0803.tex`: the original uploaded source. Do not edit it. The only intended difference from it is `\usepackage{amssymb}` in `toon_vs_json.tex`.
- `scripts/verify_byte_counts.py`: measures UTF-8 bytes of the seven appendix examples (compact JSON, canonical TOON) and checks them against the published totals. Standard library only.
- `docs/`: GitHub Pages site served from this folder. Static HTML, CSS, and JS, no build step. `docs/toon-vs-json.pdf` is a copy of `paper/toon_vs_json.pdf`.
- `docs/SCHOLAR.md`: field values for adding the paper to Google Scholar by hand.
- `CITATION.cff`, `.zenodo.json`, `paper.bib`: citation metadata.

## Commands

```bash
make verify   # check the appendix byte counts
make pdf      # compile with latexmk, pdflatex, or tectonic
make pages    # compile and copy the PDF into docs/
make clean    # remove LaTeX intermediates
```

`make verify` calls `python3`. Outside `make`, run the script with `.venv/bin/python scripts/verify_byte_counts.py` (create `.venv` first if missing).

## Rules

- This is a published paper. Do not change its claims, numbers, or wording unless asked. Fixes that only make it compile are fine; list them in the README.
- The same numbers appear in several places: the paper appendix, `scripts/verify_byte_counts.py`, the README findings table, and `docs/page.js` (byte labels and deltas for each example). If one changes, update all of them and run `make verify`.
- After changing the PDF, run `make pages` so `docs/toon-vs-json.pdf` stays identical to `paper/toon_vs_json.pdf`.
- Title, author, date (`2025/11/24`), DOI, and abstract must agree across `docs/index.html` (`citation_*` meta tags and JSON-LD), `CITATION.cff`, `.zenodo.json`, `paper.bib`, `docs/SCHOLAR.md`, and the README.
- Keep the Highwire `citation_*` tags in `docs/index.html`, the visible abstract, `robots.txt`, and `sitemap.xml`. Google Scholar indexing depends on them, and `citation_pdf_url` must point to a PDF in the same directory as the page.
- `docs/` must work as plain static files on GitHub Pages: relative paths, no bundler, no external CDN. Keep `docs/.nojekyll`.
- There are no GitHub Actions workflows. The token used for pushes lacks the `workflow` scope, so do not add files under `.github/workflows/` without asking.
- License is CC BY 4.0 for the paper, text, and script.
