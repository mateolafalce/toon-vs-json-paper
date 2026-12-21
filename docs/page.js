const EXAMPLES = {
  objects: {
    tab: "tab-objects",
    delta: "Δ = +6",
    jsonLabel: "JSON · 21 bytes",
    toonLabel: "TOON · 15 bytes",
    json: '{\n  "id": 1,\n  "name": "Ada"\n}',
    toon: "id: 1\nname: Ada",
  },
  nested: {
    tab: "tab-nested",
    delta: "Δ = +5",
    jsonLabel: "JSON · 30 bytes",
    toonLabel: "TOON · 25 bytes",
    json: '{\n  "user": {\n    "id": 1,\n    "name": "Ada"\n  }\n}',
    toon: "user:\n  id: 1\n  name: Ada",
  },
  arrays: {
    tab: "tab-arrays",
    delta: "Δ = +8",
    jsonLabel: "JSON · 28 bytes",
    toonLabel: "TOON · 20 bytes",
    json: '{\n  "tags": ["foo", "bar", "baz"]\n}',
    toon: "tags[3]: foo, bar, baz",
  },
  arrarr: {
    tab: "tab-arrarr",
    delta: "Δ = −12",
    jsonLabel: "JSON · 23 bytes",
    toonLabel: "TOON · 35 bytes",
    json: '{\n  "pairs": [[1, 2], [3, 4]]\n}',
    toon: "pairs[2]:\n- [2]: 1,2\n- [2]: 3,4",
  },
  root: {
    tab: "tab-root",
    delta: "Δ = +3",
    jsonLabel: "JSON · 13 bytes",
    toonLabel: "TOON · 10 bytes",
    json: '["x", "y", "z"]',
    toon: "[3]: x, y, z",
  },
  tabular: {
    tab: "tab-tabular",
    delta: "Δ = +16",
    jsonLabel: "JSON · 45 bytes",
    toonLabel: "TOON · 29 bytes",
    json: '{\n  "items": [\n    {"id": 1, "qty": 5},\n    {"id": 2, "qty": 3}\n  ]\n}',
    toon: "items[2]{id, qty}:\n1,5\n2,3",
  },
  strings: {
    tab: "tab-strings",
    delta: "Δ = +4",
    jsonLabel: "JSON · 34 bytes",
    toonLabel: "TOON · 30 bytes",
    json: '{\n  "version": "123",\n  "enabled": "true"\n}',
    toon: 'version: "123"\nenabled: "true"',
  },
};

const KEYS = Object.keys(EXAMPLES);
const picker = document.getElementById("picker");
if (picker) {
  const tabs = [...picker.querySelectorAll("[role=tab]")];
  const panel = document.getElementById("panel-example");
  const delta = document.getElementById("panel-delta");
  const jsonLabel = document.getElementById("json-label");
  const toonLabel = document.getElementById("toon-label");
  const jsonSrc = document.getElementById("json-src");
  const toonSrc = document.getElementById("toon-src");

  function show(key, focusTab) {
    const example = EXAMPLES[key];
    if (!example) return;
    tabs.forEach((tab) => {
      const on = tab.id === example.tab;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", example.tab);
    delta.textContent = example.delta;
    delta.classList.toggle("loss", example.delta.includes("−"));
    jsonLabel.textContent = example.jsonLabel;
    toonLabel.textContent = example.toonLabel;
    jsonSrc.textContent = example.json;
    toonSrc.textContent = example.toon;
    if (focusTab) document.getElementById(example.tab).focus();
  }

  tabs.forEach((tab, index) => {
    tab.tabIndex = tab.getAttribute("aria-selected") === "true" ? 0 : -1;
    tab.addEventListener("click", () => show(KEYS[index], false));
    tab.addEventListener("keydown", (event) => {
      let next = index;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      show(KEYS[next], true);
    });
  });

}
