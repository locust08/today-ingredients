"""Inside @media (max-width: 1023.98px) blocks, any rule that sets font-size: Npx
without a line-height gets one: headings (>= 22px) 1.12, body text 1.6, rounded to px."""
import math, re, sys

def fix_media(block: str) -> str:
    def rule(m):
        sel, body = m.group(1), m.group(2)
        fs = re.search(r'font-size:\s*([\d.]+)px', body)
        if not fs or 'line-height' in body:
            return m.group(0)
        n = float(fs.group(1))
        lh = math.floor(n * (1.12 if n >= 22 else 1.6) + 0.5)
        body2 = re.sub(r'(font-size:\s*[\d.]+px;?)', lambda x: x.group(1).rstrip(';') + f'; line-height: {lh}px;', body, count=1)
        return sel + '{' + body2 + '}'
    return re.sub(r'([^{}]+)\{([^{}]*)\}', rule, block)

for path in sys.argv[1:]:
    s = open(path, encoding='utf-8').read()
    out, i = [], 0
    for m in re.finditer(r'@media \(max-width: 1023\.98px\)\s*\{', s):
        start = m.end(); depth = 1; j = start
        while depth and j < len(s):
            depth += {'{': 1, '}': -1}.get(s[j], 0); j += 1
        out.append(s[i:start]); out.append(fix_media(s[start:j - 1])); out.append('}'); i = j
    out.append(s[i:])
    new = ''.join(out)
    if new != s:
        open(path, 'w', encoding='utf-8').write(new); print('updated', path)
