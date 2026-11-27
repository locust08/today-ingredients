"""Convert unitless line-heights to the whole-pixel values Figma lays out with.

Figma rounds each text line box to an integer pixel height (16px x 1.6 = 25.6
-> 26px). For every CSS rule that sets both `font-size: Npx` and a unitless
`line-height: R`, replace the line-height with round(N * R)px.
Usage: python scripts/round-line-heights.py <files...>
"""
import math
import re
import sys

RULE = re.compile(r'\{([^{}]*)\}')

def fix_block(body: str) -> str:
    fs = re.search(r'font-size:\s*([\d.]+)px', body)
    if not fs:
        return body
    size = float(fs.group(1))

    def repl(m):
        ratio = float(m.group(1))
        px = math.floor(size * ratio + 0.5)
        return f'line-height: {px}px'

    return re.sub(r'line-height:\s*([\d.]+)(?![\d.]*(px|rem|%|em))', repl, body)

for path in sys.argv[1:]:
    src = open(path, encoding='utf-8').read()
    out = RULE.sub(lambda m: '{' + fix_block(m.group(1)) + '}', src)
    if out != src:
        open(path, 'w', encoding='utf-8').write(out)
        print('updated', path)
