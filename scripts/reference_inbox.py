#!/usr/bin/env python3
"""Normalize a discovery task's JSONL export for human/visual review."""
import argparse
import json
import sys
from urllib.parse import urlsplit, urlunsplit

TRACKS = {"website", "product", "motion"}


def url(value):
    if not isinstance(value, str):
        raise ValueError("URL must be a string")
    parts = urlsplit(value.strip())
    if parts.scheme not in {"http", "https"} or not parts.hostname:
        raise ValueError("expected a public-facing HTTP(S) reference URL")
    if parts.username is not None or parts.password is not None:
        raise ValueError("omit credentials from URLs")
    return urlunsplit(parts._replace(netloc=parts.netloc.lower(), path=parts.path or "/"))


def normalize(lines):
    found = {}
    for number, line in enumerate(lines, 1):
        if not line.strip():
            continue
        try:
            item = json.loads(line)
            page = url(item["url"])
            discovery = url(item["discovered_via"])
            track = item["track"]
            tags = item["tags"]
            question = item["question"]
            if not isinstance(track, str) or track not in TRACKS:
                raise ValueError("track must be website, product, or motion")
            if not isinstance(tags, list) or not all(isinstance(tag, str) and tag.strip() for tag in tags):
                raise ValueError("tags must be a list of nonempty strings")
            if not isinstance(question, str) or not question.strip():
                raise ValueError("question must be a nonempty string")
            variant = item.get("variant", "")
            if not isinstance(variant, str):
                raise ValueError("variant must be a string")
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"line {number}: {exc}") from exc

        entry = found.setdefault((page, variant.strip()), {
            "url": page, "variant": variant.strip(), "tracks": [], "discovered_via": [],
            "tags": [], "questions": [], "status": "discovered",
        })
        for field, values in (
            ("tracks", [track]), ("tags", [t.strip().lower() for t in tags]),
            ("questions", [question.strip()]), ("discovered_via", [discovery]),
        ):
            for value in values:
                if value not in entry[field]:
                    entry[field].append(value)
    return found.values()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("export", type=argparse.FileType("r", encoding="utf-8"), help="JSONL file or - for stdin")
    args = parser.parse_args()
    try:
        for entry in normalize(args.export):
            print(json.dumps(entry, ensure_ascii=False))
    except ValueError as exc:
        print(exc, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
