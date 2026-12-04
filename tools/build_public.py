"""Build the public, passcode-protected WatchTower copy for GitHub Pages (repo mtippleroc-prog/watchtower-public).

    WT_PASSCODE=... python3 tools/build_public.py dist/watchtower.html <out_dir>

<out_dir> is a checkout of watchtower-public; this writes index.html (unlock page), app.enc, README.md and .nojekyll.

Same scheme as SeaRover's public copy: the built app is gzipped and encrypted with AES-256-GCM, using a key stretched
from the passcode with PBKDF2-SHA256 (600,000 rounds). Only the encrypted file and a small unlock page are published.
The passcode is read from the WT_PASSCODE environment variable and is never written to disk or committed.
"""
import gzip, json, os, re, sys

from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

ROUNDS = 600_000
src, out_dir = sys.argv[1:3]
pw = os.environ.get("WT_PASSCODE", "")
if len(pw) < 8:
    print("PUBLIC COPY NOT MADE: set WT_PASSCODE (8+ characters)"); sys.exit(1)
HERE = os.path.dirname(os.path.abspath(__file__))
html = open(src, encoding="utf-8").read()
m = re.search(r'asOf:\s*"(\d{4}-\d{2}-\d{2})"', html)
if len(html) < 100_000 or not m or "</script>" not in html[-200:]:
    print("PUBLIC COPY NOT MADE: built app looks incomplete (run python3 build.py first)"); sys.exit(1)
asof = m.group(1)
if pw in html:
    print("PUBLIC COPY NOT MADE: passcode text appears in the app"); sys.exit(1)

plain = gzip.compress(html.encode("utf-8"), 9, mtime=0)
salt, iv = os.urandom(16), os.urandom(12)
key = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=ROUNDS).derive(pw.encode("utf-8"))
blob = b"WTV1" + salt + iv + AESGCM(key).encrypt(iv, plain, None)
os.makedirs(out_dir, exist_ok=True)
open(os.path.join(out_dir, "app.enc"), "wb").write(blob)
unlock = open(os.path.join(HERE, "public_unlock.html"), encoding="utf-8").read()
open(os.path.join(out_dir, "index.html"), "w", encoding="utf-8").write(
    unlock.replace("__ROUNDS__", str(ROUNDS)).replace("__ASOF__", asof))
open(os.path.join(out_dir, "README.md"), "w", encoding="utf-8").write(
    "# WatchTower\n\nA read-only research view of Upstate New York: deal flow, news, officials, business, faith, culture "
    "and history, built from public sources. The data is encrypted; a passcode is needed to open it.\n")
open(os.path.join(out_dir, ".nojekyll"), "w").write("")
for f in ("index.html", "README.md"):
    if pw in open(os.path.join(out_dir, f), encoding="utf-8").read():
        print("PUBLIC COPY NOT MADE: passcode found in " + f); sys.exit(1)
print(f"Public copy: {out_dir} (app.enc {len(blob):,} bytes), research as of {asof}")
