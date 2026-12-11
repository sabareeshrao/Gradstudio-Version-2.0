#!/usr/bin/env python3
"""Verified six-subject import; run from destination repository with a pinned source checkout.
Original HTML bytes are preserved. No registry/route writes until every source validates."""
import argparse, base64, gzip, hashlib, json, re, shutil, sys, unicodedata
from pathlib import Path
from lxml import html

ROOT=Path("subjects/learning/playground/site")
BASE=ROOT/"templates/homepage-coverflow"
MANIFEST=Path("scripts/six-ai-import-manifest.json")
SKIP={"script","style","template","noscript"}
STRUCT={"h1","h2","h3","h4","h5","h6","svg","pre","code","figure","table","ul","ol","img","canvas","iframe","video","button","input","math","blockquote"}
MEDIA=STRUCT-{"h1","h2","h3","h4","h5","h6"}
LEGACY=re.compile(r"^(?:(?:module|section|unit|part|chapter|lesson|topic)\s*(?:no\.?\s*)?\d{1,4}(?:\.\d{1,3})?(?:\s*[:·|–—-]\s*.+)?|(?:module|section|unit)\s*:\s*.+|\d{1,3}\s*[·—–-]\s*.+)$",re.I)
COUNT=re.compile(r"\b\d{1,3}\s+(?:static\s+)?idea\s+cards?\b",re.I)
LEVEL=re.compile(r"\b(?:beginner|intermediate|advanced|expert|foundational|introductory)(?:[\s-]+friendly)?\b",re.I)
SUFFIX=re.compile(r"\s*[—–-]\s*Recreating the idea\s*$",re.I)
def clean(t): return " ".join((t or "").split())
def norm(t): return re.sub(r"[^a-z0-9]+"," ",unicodedata.normalize("NFKC",clean(t)).lower().replace("&"," and ")).strip()
def tag(n): return n.tag.lower() if isinstance(n.tag,str) else ""
def git_hash(data): return hashlib.sha1(b"blob "+str(len(data)).encode()+b"\0"+data).hexdigest()
def parse(data):
    p=html.HTMLParser(encoding="utf-8",huge_tree=True)
    doc=html.fromstring(data,parser=p)
    gz=doc.xpath('//*[@id="cge-document-gzip"]')
    if gz: doc=html.fromstring(gzip.decompress(base64.b64decode(gz[0].text_content())),parser=p)
    return doc
def text(n): return clean(n.text_content())
def classify(n,topic,subject,section):
    t=text(n); k=tag(n); comp=n.get("data-d-component","")
    if not t: return "content" if any(tag(x) in MEDIA for x in n.iter()) else "empty"
    if len(t)>340 or any(tag(x) in MEDIA for x in n.iter()): return "content"
    v=norm(t)
    if v in {norm(topic["id"]),norm(subject),norm(topic["level"]),norm(section)}: return "metadata"
    if LEGACY.fullmatch(t) and not t.endswith((".","?","!",";")): return "metadata"
    if re.fullmatch(r"\d{1,3}\s+(?:static\s+)?idea\s+cards?",t,re.I): return "metadata"
    if LEVEL.search(t) and COUNT.search(t): return "metadata"
    if COUNT.search(t) and (norm(subject) in v or norm(topic["id"]) in v) and len(t.split())<=28: return "metadata"
    if comp=="badge": return "metadata"
    children=[x for x in n if tag(x) and tag(x) not in SKIP]
    if children and all(x.get("data-d-component")=="badge" for x in children): return "metadata"
    if re.match(r"^(?:subject|level|difficulty|module|section|unit|topic|chapter|id)\s*:",t,re.I) and len(t.split())<=24 and not t.endswith((".","?","!",";")): return "metadata"
    if comp=="caption" or any(w in n.get("class","").lower() for w in ["metadata","eyebrow","subtitle"]):
        return "review" if len(t.split())<=30 else "content"
    if k in STRUCT or k in {"p","a","li"} or not children: return "content"
    # Mixed wrappers are visited child-by-child; never delete their instructional content.
    return "descend"
def inspect(data,topic,subject,section):
    doc=parse(data)
    hs=doc.xpath('//h1[not(ancestor::svg or ancestor::nav or ancestor::aside or ancestor::template)]')
    h=next((x for x in hs if text(x)),None)
    if h is None: raise ValueError("missing H1")
    original=text(h)
    actual=norm(SUFFIX.sub("",original))
    expected=norm(topic["title"])
    if not actual or (expected not in actual and actual not in expected):
        raise ValueError("original title mismatch: "+original)
    labels=[]; review=[]; first=[]
    def scan(n):
        if not tag(n) or tag(n) in SKIP: return True
        t=text(n)
        q=classify(n,topic,subject,section)
        if q=="empty": return True
        if q=="metadata":
            labels.append(t); return True
        if q=="review":
            review.append(t); return True
        if q=="descend":
            if clean(n.text): first.append(clean(n.text)); return False
            for child in n:
                if not scan(child): return False
                if clean(child.tail): first.append(clean(child.tail));return False
            return True
        first.append(t[:500] or "[visual content]");return False
    cur=h
    while cur is not None and tag(cur)!="body":
        for n in cur.itersiblings(preceding=True):
            if not tag(n) or tag(n) in SKIP or not text(n):continue
            q=classify(n,topic,subject,section)
            if q=="metadata": labels.append(text(n));continue
            if q=="review": review.append(text(n))
            break
        p=cur.getparent()
        if p is None or text(p)!=text(cur):break
        cur=p
    cur=h
    stop=False
    while cur is not None and tag(cur)!="body" and not stop:
        if clean(cur.tail):first.append(clean(cur.tail));break
        for n in cur.itersiblings():
            if not scan(n):stop=True;break
            if clean(n.tail):first.append(clean(n.tail));stop=True;break
        cur=cur.getparent()
    if not first: raise ValueError("no instructional content following title")
    return {"originalTitle":original,"headerLabels":list(dict.fromkeys(labels)),"review":list(dict.fromkeys(review)),"firstContent":first[0]}
def write_json(path,value):
    path.write_text(json.dumps(value,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
def replace_required(s,old,new,path):
    if old not in s:
        if new in s:return s
        raise ValueError(f"expected route pattern missing: {path}: {old[:100]}")
    return s.replace(old,new)
def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("--source",type=Path,help="local checkout of Gradstudio-Syllabus-Only")
    ap.add_argument("--audit-staged",action="store_true",help="read only existing staged originals; never modify routes")
    ap.add_argument("--subject",help="process only one verified subject")
    a=ap.parse_args()
    if not a.source and not a.audit_staged:ap.error("--source or --audit-staged is required")
    manifest=json.loads(MANIFEST.read_text(encoding="utf-8"))
    if a.subject:
        manifest["subjects"]={a.subject:manifest["subjects"][a.subject]}
    report=[]; verified=[]; errors=[]; reviews=[]
    for slug,sub in manifest["subjects"].items():
        syllabus=json.loads((Path("subjects/artificial-intelligence")/slug/"syllabus.json").read_text(encoding="utf-8"))
        if {norm(x["title"]) for x in syllabus["sections"]}!={norm(x["title"]) for x in sub["sections"]}:
            raise ValueError("section mismatch "+slug)
        for sec in sub["sections"]:
            for t in sec["topics"]:
                path=(a.source/t["sourcePath"]) if a.source else (ROOT/t["file"])
                try:
                    data=path.read_bytes()
                    if git_hash(data)!=t["sourceSha"]:raise ValueError("source blob hash mismatch")
                    audit=inspect(data,t,sub["title"],sec["title"])
                    row={"slug":slug,"id":t["id"],"title":t["title"],"section":sec["title"],**audit}
                    report.append(row); verified.append((t,path,row))
                    if audit["review"]:reviews.append(row)
                except Exception as e:
                    errors.append({"slug":slug,"id":t["id"],"error":str(e)})
    out=Path("lesson-header-audit")
    out.mkdir(exist_ok=True)
    write_json(out/"six-ai-headers.json",report)
    write_json(out/"six-ai-summary.json",{"expected":sum(len(s["topics"]) for sub in manifest["subjects"].values() for s in sub["sections"]),"read":len(report),"unavailable_or_invalid":errors,"needs_review":reviews})
    print(json.dumps({"read":len(report),"errors":len(errors),"needs_review":len(reviews)},indent=2))
    for row in report:print(row["id"],row["originalTitle"],"|",row["headerLabels"],"|",row["firstContent"][:100])
    if a.audit_staged:return 0
    if errors or reviews:
        print("Import blocked: inspect six-ai-summary.json; no production files or registries changed.",file=sys.stderr);return 1
    # Precompute all changes before writing anything.
    paths=[BASE/"published-learning-lessons.json",BASE/"topic-workspace-manifest.json",BASE/"lesson-header-metadata.json"]
    published,topic_manifest,metadata=[json.loads(p.read_text(encoding="utf-8")) for p in paths]
    for slug,sub in manifest["subjects"].items():
        value={"source":sub["source"],"sourceCommit":manifest["sourceCommit"],"sections":[{"number":s["number"],"title":s["title"],"topics":[{"id":t["id"],"title":t["title"],"file":t["file"]} for t in s["topics"]]} for s in sub["sections"]]}
        published["subjects"][slug]=value;topic_manifest["subjects"][slug]=value
    for t,path,row in verified:
        sub=manifest["subjects"][row["slug"]]
        metadata["byId"][t["id"]]={"id":t["id"],"subject":sub["title"],"title":t["title"],"level":t["level"],"sectionTitle":row["section"],"headerLabels":row["headerLabels"]}
    # Preserve the old top-level sourceCommit for unrelated legacy raw-file routes.
    old='["linux","ai-engineering","full-stack-development","backend-development","sql","python","java","spring-boot","pytorch"]'
    new=old[:-1]+","+ ",".join(json.dumps(x) for x in manifest["subjects"])+"]"
    edits={}
    for p in [ROOT/"subjects/learning/workspace/index.html",BASE/"topic-workspace.js"]:
        s=p.read_text(encoding="utf-8")
        s=replace_required(s,old,new,p)
        s=replace_required(s,"published-learning-lessons.json?v=8","published-learning-lessons.json?v=9",p)
        if p.suffix==".js":s=replace_required(s,"topic-workspace-manifest.json?v=6","topic-workspace-manifest.json?v=7",p)
        edits[p]=s
    p=BASE/"lesson-header.js";s=p.read_text(encoding="utf-8")
    s=replace_required(s,'const known=new Set((auditedHeaderLabels[record.id]||auditedHeaderLabels[lesson.id]||[]).map(compact));','const known=new Set([...(record.headerLabels||[]),...(auditedHeaderLabels[record.id]||auditedHeaderLabels[lesson.id]||[])].map(compact));',p)
    s=replace_required(s,"lesson-header-metadata.json?v=4","lesson-header-metadata.json?v=5",p)
    s=replace_required(s,'"v10"','"v11"',p)
    edits[p]=s
    for p in [ROOT/"subjects/learning/workspace/index.html",ROOT/"subjects/learning/topic-workspace/index.html",ROOT/"subjects/artificial-intelligence/machine-learning/sections.html"]:
        s=edits.get(p,p.read_text(encoding="utf-8"));s=replace_required(s,"lesson-header.js?v=10","lesson-header.js?v=11",p)
        if "topic-workspace.js?v=13" in s:s=s.replace("topic-workspace.js?v=13","topic-workspace.js?v=14")
        edits[p]=s
    p=ROOT/"subjects/index.html";s=p.read_text(encoding="utf-8")
    for slug in manifest["subjects"]:
        oldhref=f'href="artificial-intelligence/{slug}/index.html"'
        newhref=f'href="learning/workspace/?subject={slug}&amp;domain=artificial-intelligence"'
        s=replace_required(s,oldhref,newhref,p)
    edits[p]=s
    for t,path,row in verified:
        dest=ROOT/t["file"];dest.parent.mkdir(parents=True,exist_ok=True)
        if path.resolve()!=dest.resolve():shutil.copyfile(path,dest)
        if git_hash(dest.read_bytes())!=t["sourceSha"]:raise ValueError("copied file hash mismatch "+t["id"])
    for p,obj in zip(paths,[published,topic_manifest,metadata]):write_json(p,obj)
    for p,s in edits.items():p.write_text(s,encoding="utf-8")
    print("Verified source bytes copied and six manifests/routes integrated. Browser QA still required.")
    return 0
if __name__=="__main__":sys.exit(main())
