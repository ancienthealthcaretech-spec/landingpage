"""Keeps only the Devanagari and Malayalam letters the site uses, which more than halves those font files.

Run it from the website folder after adding Sanskrit or Malayalam text:
    pip install fonttools brotli
    python3 scripts/subset-fonts.py
"""
import glob, os, re
from fontTools import subset

files = [f for f in glob.glob("app/**/*.tsx", recursive=True) + glob.glob("components/*.tsx") + glob.glob("lib/*.ts")]
text = "".join(open(f, encoding="utf-8").read() for f in files)
devanagari = set(re.findall("[\u0900-\u097f]", text))
# The palm-leaf manuscript also shows its Sanskrit in Malayalam letters, which sit 0x400 further on.
malayalam = set(re.findall("[\u0d00-\u0d7f]", text)) | {chr(ord(c) + 0x400) for c in devanagari}

for name, letters in (("gotu-devanagari", devanagari), ("manjari-malayalam", malayalam)):
    options = subset.Options(flavor="woff2", layout_features=["*"], hinting=False)
    font = subset.load_font(f"fonts-full/{name}.woff2", options)
    tool = subset.Subsetter(options)
    tool.populate(text="".join(letters) + " \u0964\u0965\u200c\u200d\u25cc")
    tool.subset(font)
    out = f"app/fonts/{name}.woff2"
    subset.save_font(font, out, options)
    print(name, len(letters), "letters,", os.path.getsize(out) // 1024, "KB")
