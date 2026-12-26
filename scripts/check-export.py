"""Verify crawlable metadata and local links in the production static export."""
import json
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs, urlsplit, unquote
import os
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1] / 'out'
ORIGIN = 'https://soundshare.app'

class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path, self.tags, self.title, self.schema = path, [], '', []
        self.in_title = self.in_schema = False
        self.feed(path.read_text())
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags.append((tag, attrs))
        if tag == 'title': self.in_title = True
        if tag == 'script' and attrs.get('type') == 'application/ld+json':
            self.in_schema = True
            self.schema.append('')
    def handle_endtag(self, tag):
        if tag == 'title': self.in_title = False
        if tag == 'script': self.in_schema = False
    def handle_data(self, data):
        if self.in_title: self.title += data
        if self.in_schema: self.schema[-1] += data
    def attr(self, tag, key, value, attribute):
        return next((a.get(attribute) for t, a in self.tags if t == tag and a.get(key) == value), None)

assert ROOT.exists(), 'Run npm run build first.'
sitemap = ET.parse(ROOT / 'sitemap.xml')
urls = [node.text for node in sitemap.findall('.//{*}loc')]
assert len(urls) == len(set(urls)), 'Duplicate sitemap URLs'
pages = {}
for url in urls:
    path = ROOT / urlsplit(url).path.lstrip('/') / 'index.html'
    assert path.exists(), f'Sitemap destination missing: {url}'
    pages[urlsplit(url).path] = Page(path)
errors, counts, titles = [], Counter(), []
for route, page in pages.items():
    def check(condition, message):
        if not condition: errors.append(f'{route}: {message}')
    check('SoundShare' in page.title, 'title missing brand')
    titles.append(page.title)
    check(bool(page.attr('meta', 'name', 'description', 'content')), 'missing description')
    check(page.attr('link', 'rel', 'canonical', 'href') == ORIGIN + route, 'canonical mismatch')
    check(sum(t == 'h1' for t, _ in page.tags) == 1, 'expected exactly one h1')
    check('noindex' not in (page.attr('meta', 'name', 'robots', 'content') or ''), 'sitemap page marked noindex')
    check(bool(page.attr('meta', 'property', 'og:image', 'content')), 'missing OG image')
    for raw in page.schema:
        json.loads(raw)
        counts['valid_json_ld_blocks'] += 1
    for tag, attrs in page.tags:
        reference = attrs.get('href') if tag in ('a', 'link') else attrs.get('src') if tag == 'img' else None
        if not reference: continue
        parsed = urlsplit(reference)
        if parsed.netloc and parsed.netloc != 'soundshare.app': continue
        if parsed.scheme and parsed.scheme not in ('http', 'https'): continue
        if not parsed.path and not parsed.fragment: continue
        target_route = unquote(parsed.path) if parsed.path else route
        target = ROOT / target_route.lstrip('/')
        if target.is_dir(): target = target / 'index.html'
        check(target.exists(), f'missing local destination {reference}')
        counts['local_references'] += 1
        if parsed.fragment and target_route in pages:
            ids = [a.get('id') for _, a in pages[target_route].tags]
            check(unquote(parsed.fragment) in ids, f'missing anchor {reference}')
            counts['anchors'] += 1
        if tag == 'img':
            check('alt' in attrs, f'image without alt: {reference}')
            check('width' in attrs and 'height' in attrs, f'image without dimensions: {reference}')
# Product and acquisition checks on the actual exported HTML.
home_links = {a.get("href") for tag, a in pages["/"].tags if tag == "a"}
for path in ("/audio-sharing-on-mac/", "/connect-two-airpods-to-mac/", "/connect-multiple-bluetooth-headphones-to-mac/"):
    if path not in home_links:
        errors.append(f"Missing homepage link to {path}")
sound_check = pages["/audio-sharing-on-mac/"]
if not any(attrs.get("id") == "sound-check" for _, attrs in sound_check.tags):
    errors.append("Missing shareable headphone check")
provider = os.getenv("NEXT_PUBLIC_APP_STORE_PROVIDER_TOKEN", "").strip()
if provider and not provider.isdecimal():
    errors.append("Invalid App Store provider identifier")
if not provider and os.getenv("GITHUB_ACTIONS") == "true":
    errors.append("Deployment missing APP_STORE_PROVIDER_TOKEN")
for route, page in pages.items():
    banner = page.attr("meta", "name", "apple-itunes-app", "content") or ""
    if provider and f"affiliate-data=pt={provider}&ct=website&mt=8" not in banner:
        errors.append(f"{route}: missing or incorrect banner attribution")
    store_links = [urlsplit(a["href"]) for tag, a in page.tags if tag == "a" and
                   (a.get("data-placement") or "apps.apple.com" in a.get("href", ""))]
    if not store_links and (route in ("/", "/support/") or any(a.get("data-placement") == "guide-hero" for _, a in page.tags)):
        errors.append(f"{route}: missing download link")
    for link in store_links:
        query = parse_qs(link.query)
        if link.scheme != "https" or link.hostname != "apps.apple.com" or not link.path.endswith("/id6742040464"):
            errors.append(f"{route}: unexpected App Store destination")
        if provider and (link.path != "/app/apple-store/id6742040464" or query.get("pt") != [provider]
                         or query.get("ct") != ["website"] or query.get("mt") != ["8"]):
            errors.append(f"{route}: missing or incorrect website attribution")
        counts["app_store_links"] += 1
if not provider:
    print("Provider token unset. App Store campaign attribution is unavailable in this build.", file=sys.stderr)
for title, count in Counter(titles).items():
    if count > 1: errors.append(f'Duplicate title: {title}')
legacy = Page(ROOT / 'sound-share/index.html')
assert 'noindex' in legacy.attr('meta', 'name', 'robots', 'content')
assert legacy.attr('link', 'rel', 'canonical', 'href') == ORIGIN + '/audio-sharing-on-mac/'
assert ORIGIN + '/sitemap.xml' in (ROOT / 'robots.txt').read_text()
assert '/sound-share/' not in [urlsplit(url).path for url in urls]
result = {'indexable_pages': len(pages), **dict(counts), 'errors': errors}
print(json.dumps(result, indent=2))
if errors: raise SystemExit(1)
