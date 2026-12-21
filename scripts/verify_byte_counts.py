#!/usr/bin/env python3
"""Reproduce the appendix byte counts from the paper.

JSON examples are measured in compact form. TOON examples follow canonical
formatting: indent = 2 spaces, one space after ':', no spaces after commas
in arrays and field lists, and no trailing spaces.
"""

from __future__ import annotations

CASES = [
    {
        "name": "Objects",
        "json": '{"id":1,"name":"Ada"}',
        "toon": "id: 1\nname: Ada",
        "json_bytes": 21,
        "toon_bytes": 15,
        "delta": 6,
    },
    {
        "name": "Nested objects",
        "json": '{"user":{"id":1,"name":"Ada"}}',
        "toon": "user:\n  id: 1\n  name: Ada",
        "json_bytes": 30,
        "toon_bytes": 25,
        "delta": 5,
    },
    {
        "name": "Primitive arrays",
        "json": '{"tags":["foo","bar","baz"]}',
        "toon": "tags[3]: foo,bar,baz",
        "json_bytes": 28,
        "toon_bytes": 20,
        "delta": 8,
    },
    {
        "name": "Arrays of arrays",
        "json": '{"pairs":[[1,2],[3,4]]}',
        "toon": "pairs[2]:\n  - [2]: 1,2\n  - [2]: 3,4",
        "json_bytes": 23,
        "toon_bytes": 35,
        "delta": -12,
    },
    {
        "name": "Root arrays",
        "json": '["x","y","z"]',
        "toon": "[3]: x,y,z",
        "json_bytes": 13,
        "toon_bytes": 10,
        "delta": 3,
    },
    {
        "name": "Tabular arrays",
        "json": '{"items":[{"id":1,"qty":5},{"id":2,"qty":3}]}',
        "toon": "items[2]{id,qty}:\n  1,5\n  2,3",
        "json_bytes": 45,
        "toon_bytes": 29,
        "delta": 16,
    },
    {
        "name": "Strings that look like literals",
        "json": '{"version":"123","enabled":"true"}',
        "toon": 'version: "123"\nenabled: "true"',
        "json_bytes": 34,
        "toon_bytes": 30,
        "delta": 4,
    },
]


def utf8_len(value: str) -> int:
    return len(value.encode("utf-8"))


def main() -> int:
    failures = 0
    print(f"{'structure':<34} {'JSON':>6} {'TOON':>6} {'delta':>6}  status")
    print("-" * 64)
    for case in CASES:
        json_n = utf8_len(case["json"])
        toon_n = utf8_len(case["toon"])
        delta = json_n - toon_n
        ok = (
            json_n == case["json_bytes"]
            and toon_n == case["toon_bytes"]
            and delta == case["delta"]
        )
        failures += int(not ok)
        status = "ok" if ok else "MISMATCH"
        print(
            f"{case['name']:<34} {json_n:6d} {toon_n:6d} {delta:6d}  {status}"
        )
        if not ok:
            print(
                "  expected "
                f"JSON={case['json_bytes']} TOON={case['toon_bytes']} "
                f"delta={case['delta']}"
            )
    if failures:
        print(f"\n{failures} case(s) failed")
        return 1
    print("\nAll appendix byte counts match the paper.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
