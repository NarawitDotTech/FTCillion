"""Refresh official FTC award names and event codes from the public season results."""
from collections import defaultdict
from datetime import date
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.request import urlopen

SOURCE = "https://ftc-events.firstinspires.org/2026/awards"

class Results(HTMLParser):
    def __init__(self):
        super().__init__()
        self.rows = defaultdict(set)
        self.cells = None
        self.in_cell = False
        self.event = ""

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "tr" and "firstitid" in attrs:
            self.cells, self.event = [], ""
        elif self.cells is not None:
            if tag == "td":
                self.cells.append("")
                self.in_cell = True
            if tag == "a" and len(self.cells) == 2:
                self.event = attrs.get("href", "").split("/")[-1]

    def handle_data(self, data):
        if self.in_cell:
            self.cells[-1] += data

    def handle_endtag(self, tag):
        if tag == "td":
            self.in_cell = False
        if tag == "tr" and self.cells is not None:
            if self.event and len(self.cells) >= 3:
                self.rows[" ".join(self.cells[2].split())].add(self.event)
            self.cells = None

parser = Results()
with urlopen(SOURCE, timeout=30) as response:
    parser.feed(response.read().decode("utf-8"))
if not any("Inspire Award" in name for name in parser.rows):
    raise ValueError("Expected FTC award results; preserving previous snapshot")
data = {"source": SOURCE, "updated": date.today().isoformat(), "awards": [
    {"name": name, "exampleEvent": sorted(events)[0]} for name, events in sorted(parser.rows.items())
]}
target = Path(__file__).resolve().parents[1] / "lib/manual/event-awards.json"
temp = target.with_suffix(".tmp")
temp.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
temp.replace(target)
print(f"Imported {len(data['awards'])} distinct award listings")
