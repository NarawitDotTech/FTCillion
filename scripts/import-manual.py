"""Refresh the searchable text from FIRST's complete BIOBUZZ HTML manual."""
import json
import os
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote
from urllib.request import urlopen

URL = "https://ftc-resources.firstinspires.org/ftc/game/cm-html"
DEST = Path(__file__).resolve().parents[1] / "lib/manual/biobuzz.json"


class Manual(HTMLParser):
    def __init__(self):
        super().__init__()
        self.inside = False
        self.heading = ""
        self.buffer = []
        self.section = ""
        self.topic = ""
        self.sections = []
        self.blocks = []

    def flush(self):
        text = " ".join("".join(self.buffer).split())
        self.buffer = []
        if not text:
            return
        if self.heading == "h1":
            self.section = self.topic = text
            self.sections.append(text)
        elif self.heading:
            self.topic = text
        if self.section:
            self.blocks.append((self.section, self.topic, text))

    def handle_starttag(self, tag, attrs):
        if tag == "body":
            self.inside = True
        if not self.inside:
            return
        if tag in ("h1", "h2", "h3"):
            self.flush()
            self.heading = tag
        elif tag in ("p", "tr"):
            self.flush()
        elif tag == "br":
            self.buffer.append(" ")
        elif tag == "img":
            self.buffer.extend([" ", dict(attrs).get("alt") or "", " "])

    def handle_endtag(self, tag):
        if tag in ("p", "tr", "h1", "h2", "h3", "body"):
            self.flush()
        if tag == self.heading:
            self.heading = ""
        if tag == "body":
            self.inside = False

    def handle_data(self, data):
        if self.inside:
            self.buffer.append(data)


with urlopen(URL, timeout=45) as response:
    source = response.geturl()
    raw = response.read()
if "BIOBUZZ" not in unquote(source).upper():
    raise ValueError("Expected the official BIOBUZZ manual")
charset = re.search(rb'charset=([\w-]+)', raw[:2000], re.I)
manual = Manual()
manual.feed(raw.decode(charset[1].decode() if charset else "utf-8"))
manual.close()
if len(manual.sections) != 16 or "glossary" not in manual.sections[-1].lower():
    raise ValueError("Incomplete manual; keeping the previous index")

passages = []
for section, topic, text in manual.blocks:
    words = text.split()
    for i in range(0, len(words), 125):
        part = " ".join(words[i:i + 125])
        if passages and passages[-1]["heading"] == topic and len(passages[-1]["text"]) + len(part) < 820:
            passages[-1]["text"] += "\n" + part
        else:
            passages.append(dict(section=section, heading=topic, text=part))
index = dict(source=source, sections=manual.sections, passages=passages)
tmp = DEST.with_suffix(".tmp")
tmp.write_text(json.dumps(index, ensure_ascii=False), encoding="utf-8")
os.replace(tmp, DEST)
print(f"Indexed {len(manual.sections)} sections and {len(passages)} passages from {unquote(source)}")
