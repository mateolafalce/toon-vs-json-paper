PAPER := paper/toon_vs_json
PDF := paper/toon_vs_json.pdf
DOCS_PDF := docs/toon-vs-json.pdf

.PHONY: all pdf verify clean pages

all: pdf verify pages

pdf:
	cd paper && (command -v latexmk >/dev/null && latexmk -pdf -interaction=nonstopmode toon_vs_json.tex) \
		|| (command -v pdflatex >/dev/null && pdflatex -interaction=nonstopmode toon_vs_json.tex && pdflatex -interaction=nonstopmode toon_vs_json.tex) \
		|| (command -v tectonic >/dev/null && tectonic -X compile toon_vs_json.tex) \
		|| (echo "Install TeX Live, latexmk, or tectonic" && exit 1)

pages: pdf
	cp $(PDF) $(DOCS_PDF)

verify:
	python3 scripts/verify_byte_counts.py

clean:
	cd paper && rm -f *.aux *.log *.out *.toc *.fls *.fdb_latexmk *.synctex.gz *.xdv
