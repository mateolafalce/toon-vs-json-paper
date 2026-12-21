# TOON vs. JSON: A Mathematical Evaluation of Byte Efficiency in Structured Data

[![DOI](https://img.shields.io/badge/DOI-10.13140%2FRG.2.2.35929.58726-blue)](https://doi.org/10.13140/RG.2.2.35929.58726)
[![ResearchGate](https://img.shields.io/badge/ResearchGate-preprint-00CCBB)](https://www.researchgate.net/publication/397903673_TOON_vs_JSON_A_Mathematical_Evaluation_of_Byte_Efficiency_in_Structured_Data)
[![PDF](https://img.shields.io/badge/PDF-paper-B31B1B)](https://mateolafalce.github.io/toon-vs-json-paper/toon-vs-json.pdf)
[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Google Scholar](https://img.shields.io/badge/Google%20Scholar-profile-4285F4)](https://scholar.google.com/citations?user=0BijSh4AAAAJ)

**Mateo Lafalce** · UTN-FRLP · November 2025

This repository is the archival home of the preprint first published on ResearchGate. It contains the LaTeX source, the compiled PDF, citation metadata, a GitHub Pages landing page prepared for Google Scholar indexing, and a script that reproduces the appendix byte counts.

- Paper page: <https://mateolafalce.github.io/toon-vs-json-paper/>
- PDF: [`paper/toon_vs_json.pdf`](paper/toon_vs_json.pdf)
- ResearchGate: <https://www.researchgate.net/publication/397903673_TOON_vs_JSON_A_Mathematical_Evaluation_of_Byte_Efficiency_in_Structured_Data>
- DOI: <https://doi.org/10.13140/RG.2.2.35929.58726>
- Google Scholar profile: <https://scholar.google.com/citations?user=0BijSh4AAAAJ>
- Official TOON write-up derived from this analysis: <https://toonformat.dev/reference/efficiency-formalization>

## Abstract

Large Language Models (LLMs) increasingly rely on structured data for inference and function calling; however, standard formats like JSON introduce significant verbosity that inflates token usage and inference costs (Sennrich, 2016). This paper analyzes Token-Oriented Object Notation (TOON), a serialization format designed as a lossless, drop-in alternative to the JSON data model, optimized specifically to minimize tokenization overhead. We present a formal mathematical comparison between TOON and JSON to evaluate whether TOON achieves quantifiable efficiency gains by eliminating structural redundancy. The findings demonstrate that TOON objectively reduces the byte-size of structured data, thereby decreasing the token count processed by LLMs and improving the economic efficiency of AI systems, with the exception of the 'array of arrays' structure.

## Findings

The paper defines recursive byte-length functions \(L_{\mathrm{json}}\) and \(L_{\mathrm{toon}}\) and studies the efficiency delta

\[
\Delta = L_{\mathrm{json}}(\Omega) - L_{\mathrm{toon}}(\Omega).
\]

Under compact JSON and canonical TOON:

| Structure | Appendix \(\Delta\) | Result |
| --- | ---: | --- |
| Simple objects | \(+6\) | TOON smaller |
| Nested objects | \(+5\) | TOON smaller at shallow depth |
| Primitive arrays | \(+8\) | TOON smaller |
| Root arrays | \(+3\) | TOON smaller |
| Tabular arrays | \(+16\) | TOON smaller; strongest case |
| Strings that look like literals | \(+4\) | TOON smaller |
| Arrays of arrays | \(-12\) | JSON smaller |

TOON also loses efficiency as nesting depth \(d\) grows, because each extra level adds indentation bytes.

## Repository layout

```text
.
├── paper/
│   ├── toon_vs_json.tex     # compilable source
│   ├── toon_vs_json.pdf     # compiled paper
│   └── toon_0803.tex        # original uploaded source
├── docs/                    # GitHub Pages landing page for Scholar
│   ├── index.html
│   └── toon-vs-json.pdf
├── scripts/verify_byte_counts.py
├── CITATION.cff
├── paper.bib
└── .zenodo.json
```

The only change from the original source is `\usepackage{amssymb}`, required to compile `\mathbb{Z}`.

## Compile the paper

```bash
make pdf
```

This uses `latexmk`, `pdflatex`, or `tectonic`, whichever is available.

## Reproduce the appendix counts

```bash
make verify
```

The script measures UTF-8 bytes for the seven appendix examples and checks them against the published totals.

## Cite

```bibtex
@article{lafalce2025toonjson,
  author       = {Lafalce, Mateo},
  title        = {{TOON} vs. {JSON}: A Mathematical Evaluation of Byte Efficiency in Structured Data},
  year         = {2025},
  month        = nov,
  doi          = {10.13140/RG.2.2.35929.58726},
  url          = {https://doi.org/10.13140/RG.2.2.35929.58726},
  howpublished = {ResearchGate preprint}
}
```

APA:

> Lafalce, M. (2025). *TOON vs. JSON: A mathematical evaluation of byte efficiency in structured data*. ResearchGate. https://doi.org/10.13140/RG.2.2.35929.58726

## Google Scholar

Google Scholar does not offer a public upload form for individual papers. Indexing happens when a crawler finds a scholarly PDF or an HTML abstract page with Highwire `citation_*` tags.

This repository publishes that page at `docs/index.html`, with:

- `citation_title`, `citation_author`, `citation_publication_date`
- `citation_pdf_url` pointing at the PDF in the same directory
- a visible abstract
- `robots.txt` and `sitemap.xml`

After GitHub Pages is live, add the paper to the author profile:

1. Open <https://scholar.google.com/citations?user=0BijSh4AAAAJ>
2. Use **Add articles** / **Add article manually**
3. Enter the title, author, date `2025/11/24`, DOI, and the PDF URL
4. Keep the ResearchGate DOI as the canonical identifier so Scholar can merge versions

See [`docs/SCHOLAR.md`](docs/SCHOLAR.md) for the exact field values.

## Related records

- ResearchGate preprint, 24 November 2025
- Efficiency formalization merged into the official TOON documentation: [toon-format/toon#221](https://github.com/toon-format/toon/pull/221)
- Later citation: Kutschka and Geiger, *Notation Matters: A Benchmark Study of Token-Optimized Formats in Agentic AI Systems*, [arXiv:2605.29676](https://arxiv.org/abs/2605.29676)

## License

The paper, figures, and accompanying text are released under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The verification script is released under the same license.
