"""Build the text-only distribution and its self-contained, offline guide."""

import base64
import hashlib
import html
import io
from pathlib import Path
import re
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED


ROOT = Path(__file__).resolve().parents[1]
NAME = "in-your-own-words"
SOURCE = ROOT / NAME
FILES = ("SKILL.md", "LICENSE", "agents/openai.yaml", "README.md",
         "README.zh-CN.md", "prompt.txt")


def read_release():
    files = {}
    for name in FILES:
        path = SOURCE / name
        if path.resolve() != path or not path.is_file():
            raise ValueError(f"Expected a regular file at {path}")
        content = path.read_text(encoding="utf-8")
        if not content.strip() or "\0" in content or "\ufeff" in content:
            raise ValueError(f"Unexpected text content in {name}")
        files[name] = content
    if not files["SKILL.md"].startswith(f"---\nname: {NAME}\n"):
        raise ValueError("Manifest name must match the containing directory")
    if len(files["prompt.txt"]) > 1500:
        raise ValueError("Keep the portable prompt within 1,500 characters")
    for name, content in files.items():
        if name.endswith(".md"):
            for target in re.findall(r'\]\(([^)]+)\)', content):
                if not target.startswith("https://") and target not in files:
                    raise ValueError(f"Unresolved reference in {name}: {target}")
    return files


def archive(files):
    buffer = io.BytesIO()
    with ZipFile(buffer, "w") as package:
        for name, content in files.items():
            entry = ZipInfo(f"{NAME}/{name}", (2026, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            package.writestr(entry, content.encode("utf-8"),
                             compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(buffer) as check:
        if check.testzip() or len(check.namelist()) != len(files):
            raise ValueError("Corrupt archive")
        for name, content in files.items():
            if check.read(f"{NAME}/{name}").decode("utf-8") != content:
                raise ValueError(f"Content mismatch for {name}")
    return buffer.getvalue()


def build():
    files = read_release()
    data = archive(files)
    digest = hashlib.sha256(data).hexdigest()
    guide = (ROOT / "tools/guide.html").read_text(encoding="utf-8")
    values = {
        "ZIP": base64.b64encode(data).decode("ascii"),
        "PROMPT": html.escape(files["prompt.txt"].strip()),
        "HASH": digest,
        "KB": f"{len(data) / 1024:.1f}",
        "NOTICE": html.escape(files["LICENSE"].strip()),
    }
    for key, value in values.items():
        marker = "{{" + key + "}}"
        if marker not in guide:
            raise ValueError(f"Missing guide field {marker}")
        guide = guide.replace(marker, value)
    if re.search(r"\{\{[A-Z]+\}\}", guide):
        raise ValueError("Unresolved guide field")
    (ROOT / "docs").mkdir(exist_ok=True)
    (ROOT / f"{NAME}.zip").write_bytes(data)
    (ROOT / "docs/index.html").write_bytes(guide.encode("utf-8"))
    print(f"{NAME}.zip  {len(data):,} bytes  SHA-256 {digest}")
    print(f"docs/index.html  {len(guide.encode('utf-8')):,} bytes")


if __name__ == "__main__":
    build()
