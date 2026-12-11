#!/usr/bin/env python3
"""Read-only inventory of original lesson headers (including compressed exports)."""
import base64
import csv
import gzip
import json
import re
from collections import Counter
from pathlib import Path
from lxml import html

ROOT = Path("subjects/learning/playground/site")
REG = ROOT / "templates/homepage-coverflow/published-learning-lessons.json"
OUT = Path("lesson-header-audit")
OUT.mkdir(exist_ok=True)
SKIP = {"script", "style", "template", "noscript"}
STRUCTURAL = {"h1", "h2", "h3", "h4", "h5", "h6", "svg", "pre", "code", "figure", "table", "ul", "ol", "article", "img", "canvas", "iframe", "video", "button", "input"}
LEVEL = re.compile(r"\b(beginner|intermediate|advanced|expert|foundational|introductory)\b", re.I)
COUNT = re.compile(r"\b\d{1,3}\s+(?:static\s+)?idea\s+cards?\b", re.I)
LEGACY = re.compile(r"^(?:module|section|unit|part|chapter|lesson|topic)\s*\d{1,4}\b", re.I)
SEP = re.compile(r"\s*[·|•]\s*")
def clean(s):
    return " ".join((s or "").split())
def norm(s):
    return re.sub(r"[^a-z0-9]+", " ", clean(s).lower()).strip()
def tag(n):
    return n.tag.lower() if isinstance(n.tag, str) else ""
def describe(n, side):
    return {"side":side,"tag":tag(n),"component":n.get("data-d-component",""),"class":n.get("class",""),"text":clean(n.text_content())[:700]}
def surrounding(h, limit=8):
    result = []
    cur = h
    for _ in range(8):
        if cur is None or tag(cur) == "body": break
        for n in cur.itersiblings(preceding=True):
            if tag(n) in SKIP or not tag(n): continue
            t = clean(n.text_content())
            if not t: continue
            result.append(describe(n, "before"))
            break
        if result: break
        cur = cur.getparent()
    cur = h
    after = 0
    for _ in range(8):
        if cur is None or tag(cur) == "body": break
        for n in cur.itersiblings():
            if tag(n) in SKIP or not tag(n): continue
            if not clean(n.text_content()) and not any(tag(x) in STRUCTURAL for x in n.iter()): continue
            result.append(describe(n, "after"))
            after += 1
            if after >= limit: return result
        cur = cur.getparent()
    return result
def classify(b, subject, section, topic_id):
    t, component = b["text"], b["component"]
    if not t: return "empty"
    if b["tag"] in STRUCTURAL: return "instructional-structure"
    if len(t) > 340: return "instructional-text"
    if LEGACY.match(t) and not t.endswith((".", "?", "!")): return "module-label"
    if norm(t) in (norm(subject), norm(section), norm(topic_id)): return "exact-label"
    if re.match(r"^\d{1,4}\s*[·:—–-]", t): return "numbered-label-review"
    if LEVEL.search(t) and COUNT.search(t): return "difficulty-and-count"
    if component == "badge": return "badge"
    if COUNT.search(t) and (len(SEP.split(t)) > 1 or len(t.split()) <= 8): return "count-label"
    if component == "caption" or "meta" in b["class"].lower() or "eyebrow" in b["class"].lower(): return "caption-review"
    if LEVEL.fullmatch(t): return "difficulty-label"
    return "instructional-or-review"
def parse(path):
    data = path.read_bytes()
    root = html.fromstring(data)
    gz = root.xpath('//*[@id="cge-document-gzip"]')
    if gz:
        root = html.fromstring(gzip.decompress(base64.b64decode(gz[0].text_content())))
    hs = root.xpath('//h1[not(ancestor::svg or ancestor::nav or ancestor::aside or ancestor::template)]')
    if not hs: raise ValueError("No lesson h1")
    return hs[0]
manifest = json.loads(REG.read_text())
rows, errors, counts = [], [], Counter()
for subject, info in manifest["subjects"].items():
    for section in info["sections"]:
        for t in section["topics"]:
            if not t.get("file"): continue
            row = {"subject":subject,"id":t["id"],"registered_title":t["title"],"section":section["title"],"file":t["file"]}
            try:
                h = parse(ROOT / t["file"])
                row["original_title"] = clean(h.text_content())
                row["blocks"] = surrounding(h)
                for block in row["blocks"]:
                    block["classification"] = classify(block,subject,section["title"],t["id"])
                leading = []
                for block in row["blocks"]:
                    if block["side"] == "before":
                        if block["classification"] not in {"instructional-structure","instructional-text","instructional-or-review"}: leading.append(block)
                        continue
                    if block["classification"] in {"instructional-structure","instructional-text","instructional-or-review"}: break
                    leading.append(block)
                row["leading_metadata_candidates"] = leading
                row["first_content"] = next((b["text"] for b in row["blocks"] if b["side"]=="after" and b not in leading),"")
                counts["read"] += 1
                if leading: counts["headers_with_candidates"] += 1
                for block in leading: counts[block["classification"]] += 1
            except Exception as exc:
                row["error"] = str(exc)
                errors.append({"id":t["id"],"file":t["file"],"error":str(exc)})
            rows.append(row)
summary = {"registered":len(rows),"read":counts["read"],"unreadable":len(errors),"headers_with_candidates":counts["headers_with_candidates"],"classification_counts":dict(counts),"errors":errors}
(OUT/"headers.json").write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding="utf-8")
(OUT/"summary.json").write_text(json.dumps(summary,ensure_ascii=False,indent=2),encoding="utf-8")
with (OUT/"headers.csv").open("w",encoding="utf-8-sig",newline="") as f:
    w=csv.writer(f)
    w.writerow(["subject","id","registered title","original title","header candidates","first remaining content","next blocks","error"])
    for r in rows:
        w.writerow([r["subject"],r["id"],r["registered_title"],r.get("original_title","")," | ".join(b["text"] for b in r.get("leading_metadata_candidates",[])),r.get("first_content","")," | ".join(b["text"] for b in r.get("blocks",[])),r.get("error","")])
print(json.dumps(summary,ensure_ascii=False,indent=2))
for r in rows:
    if r.get("leading_metadata_candidates"):
        print(r["id"], " | ".join(b["text"] for b in r["leading_metadata_candidates"]))
