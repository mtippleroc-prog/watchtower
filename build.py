"""Build WatchTower: inline app/data.js into app/app_template.html -> dist/watchtower.html.
Usage: python3 build.py   (then publish dist/watchtower.html to the WatchTower artifact URL)"""
import pathlib, re, subprocess, sys
root = pathlib.Path(__file__).parent
data = (root/'app'/'data.js').read_text()
tpl = (root/'app'/'app_template.html').read_text()
# every sale or gift must say where the thing bought or funded is; the lead story on Today depends on it
deals = data[data.index('  deals: ['):data.index('  officials: [')]
unmarked = [l.strip()[:150] for l in deals.splitlines()
            if re.search(r'"t": ?"(ma|cre|phil)"', l) and not re.search(r'"loc": ?"(in|out)"', l)]
if unmarked:
    print('\n'.join(unmarked))
    sys.exit('BUILD FAILED: add "loc": "in" or "out" to the deals above (REFRESH_INSTRUCTIONS.md, Money in Motion)')
assert '/*DATA*/' in tpl, 'template is missing the /*DATA*/ placeholder'
html = tpl.replace('/*DATA*/', data)
# inline the SEC EDGAR feed (tools/sec_feed.json, refreshed by .github/workflows/sec.yml) for the SEC Filings tab
import json
feed_path = root/'tools'/'sec_feed.json'
feed = json.dumps(json.loads(feed_path.read_text()), ensure_ascii=False).replace('</', '<\\/') if feed_path.exists() else 'null'
assert '/*SECFEED*/null' in html, 'template is missing the /*SECFEED*/ placeholder'
html = html.replace('/*SECFEED*/null', feed)
out = root/'dist'/'watchtower.html'
out.parent.mkdir(exist_ok=True)
out.write_text(html)
# syntax-check the page's scripts with node, if available
js = '\n'.join(re.findall(r'<script>(.*?)</script>', html, re.S))
chk = root/'dist'/'_check.js'; chk.write_text(js)
try:
    r = subprocess.run(['node', '--check', str(chk)], capture_output=True, text=True)
    if r.returncode: print(r.stderr); sys.exit('BUILD FAILED: script syntax error')
except FileNotFoundError:
    print('node not found; skipped syntax check')
finally:
    chk.unlink(missing_ok=True)
print(f'built {out} ({len(html):,} bytes)')
