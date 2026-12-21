# Add this paper to Google Scholar

Google Scholar indexes scholarly PDFs and HTML abstract pages. It does not provide a public API for depositing a paper. After the GitHub Pages site is live, add the record to the author profile so the work is listed even before the crawler merges versions.

Profile: <https://scholar.google.com/citations?user=0BijSh4AAAAJ>

## Manual profile entry

Use **Add article manually** and fill:

| Field | Value |
| --- | --- |
| Title | TOON vs. JSON: A Mathematical Evaluation of Byte Efficiency in Structured Data |
| Authors | Mateo Lafalce |
| Publication date | 2025/11/24 |
| Journal / conference | ResearchGate preprint |
| DOI | 10.13140/RG.2.2.35929.58726 |
| URL | https://mateolafalce.github.io/toon-vs-json-paper/ |
| PDF | https://mateolafalce.github.io/toon-vs-json-paper/toon-vs-json.pdf |
| Description | Use the abstract from the paper |

If Scholar later finds the ResearchGate or GitHub Pages version, merge the duplicates from the profile.

## What this site already exposes to the crawler

`docs/index.html` includes Highwire Press tags required by the [Scholar inclusion guidelines](https://scholar.google.com/intl/en/scholar/inclusion.html):

- `citation_title`
- `citation_author`
- `citation_publication_date`
- `citation_pdf_url` (PDF in the same subdirectory as the HTML abstract)
- `citation_doi`
- `citation_abstract_html_url`
- `citation_technical_report_institution`

The PDF is searchable, under 5 MB, and places the title, author, and abstract on the first page.

## Optional: Zenodo DOI

ResearchGate already issued `10.13140/RG.2.2.35929.58726`. A second DOI is optional. To mint a Zenodo DOI for the GitHub archive:

1. Sign in at <https://zenodo.org> with GitHub
2. Enable `mateolafalce/toon-vs-json-paper`
3. Create a GitHub release

`.zenodo.json` already contains the title, abstract, author, and related ResearchGate DOI.
