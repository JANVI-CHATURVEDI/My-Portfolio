from pathlib import Path
import re

root = Path('.')
moods = {'love', 'happy', 'joy', 'curious', 'thinking', 'sleepy', 'surprised', 'excited', 'shy', 'sad', 'calm'}
literal = re.compile(r"'((?:\\.|[^'\\])*)'")

def clean(value):
    value = value.replace(r"\'", "'").strip()
    value = re.sub(r'^(?:' + '|'.join(moods) + r')\|', '', value)
    value = re.sub(r'@[a-z]+\s*', '', value)
    return value

def collect(path):
    source = path.read_text(encoding='utf-8')
    begin = source.index('const G = `')
    finish = source.index('const used =', begin)
    region = source[begin:finish]
    items = []
    match = re.search(r'const G = `(.*?)`\.split\(\'\\n\'\);', region, re.S)
    if match:
        items.extend(match.group(1).splitlines())
    for raw in literal.findall(region):
        value = clean(raw)
        if value.startswith('/') or value in moods or len(value) < 8:
            continue
        items.append(value)
    for match in re.finditer(r'th:\s*\[(.*?)\]', source, re.S):
        for raw in literal.findall(match.group(1)):
            items.append(clean(raw))
    for match in re.finditer(r"say\(fresh\(\[(.*?)\]\)", source, re.S):
        for raw in literal.findall(match.group(1)):
            items.append(clean(raw))
    lines = []
    seen = set()
    for item in items:
        item = clean(item)
        if not item or item.startswith('/') or item in moods:
            continue
        for part in item.split('~'):
            part = clean(part)
            if part and part not in seen:
                seen.add(part)
                lines.append(part)
    return lines

floating = collect(root / 'src/components/FloatingPuff.jsx')
demo = collect(root / 'src/components/PuffExperience.jsx')
dynamic = [
    '<project name> caught your eye. Good choice.',
    '<project name>? I approve of this detour.',
    '<project name> caught your eye. Want the story?',
    '<project name>. An excellent little rabbit hole.',
]
output = [
    '# Puff dialogue inventory',
    '',
    'Current spoken copy from the floating companion and the dedicated `/puff` experience. Each bullet is one bubble; repeated lines are listed once per section.',
    '',
    '## Floating companion',
    '',
]
output.extend(f'- {line}' for line in floating)
output += ['', '### Project-name replies', '']
output.extend(f'- {line}' for line in dynamic)
output += ['', '## `/puff` experience', '']
output.extend(f'- {line}' for line in demo)
output.append('')
Path('docs').mkdir(exist_ok=True)
(Path('docs') / 'puff-dialogue.md').write_text('\n'.join(output), encoding='utf-8')
