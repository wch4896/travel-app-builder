#!/usr/bin/env bash
# Rebuilds the heading font: Chiron GoRound TC (SIL OFL 1.1) cut down to the characters the app prints.
# Needs Python with `pip install fonttools brotli`. Run it when the font test in tests/unit/brand.test.ts fails.
set -euo pipefail
cd "$(dirname "$0")/.."
out=src/styles/fonts
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
src=${CHIRON_TTF:-$tmp/src.ttf}
[ -f "$src" ] || curl -fsSL -o "$src" 'https://raw.githubusercontent.com/google/fonts/main/ofl/chirongoroundtc/ChironGoRoundTC%5Bwght%5D.ttf'
python3 - "$out/chars.txt" <<'P'
import glob, sys
text = ''.join(open(f, encoding='utf8').read() for f in glob.glob('src/**/*.ts*', recursive=True))
chars = {c for c in text if 0x2000 <= ord(c) < 0x1F000} | set('，。！？：；、（）「」『』《》〈〉—…·・“”‘’％～→✓×○零一二三四五六七八九十百千萬年月日時分秒週天')
open(sys.argv[1], 'w', encoding='utf8').write(''.join(sorted(chars)))
P
python3 -c "print(''.join(map(chr, [*range(32, 127), *range(0xA0, 0x250)])))" > "$tmp/latin.txt"
fonttools varLib.instancer -q "$src" wght=700 -o "$tmp/bold.ttf"
pyftsubset "$tmp/bold.ttf" --text-file="$out/chars.txt" --flavor=woff2 --layout-features=kern,palt,ccmp,locl --output-file="$out/round-tc.woff2" &
pyftsubset "$src" --text-file="$tmp/latin.txt" --flavor=woff2 --layout-features=kern,liga,tnum,pnum,ccmp,locl,mark --output-file="$out/round-latin.woff2" &
wait
ls -l "$out"
