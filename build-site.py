"""Builds docs/index.html from src/index.html: adds the install tags and uses the bundled font."""
import pathlib, re
here = pathlib.Path(__file__).parent
s = (here / 'src/index.html').read_text()
s, n = re.subn(r'<link href="https://fonts[^>]*>\n', '''<meta name="robots" content="noindex">
<meta name="theme-color" content="#1d62a8">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="סטטיסטיקה">
<style>
@font-face{font-family:Rubik;src:url(rubik-hebrew.woff2) format("woff2");font-weight:300 900;font-display:swap;unicode-range:U+0307-0308,U+0590-05FF,U+200C-2010,U+20AA,U+25CC,U+FB1D-FB4F}
@font-face{font-family:Rubik;src:url(rubik-latin.woff2) format("woff2");font-weight:300 900;font-display:swap;unicode-range:U+0000-00FF,U+2000-200B,U+2011-206F,U+2190-2193,U+2212}
</style>
''', s)
assert n == 1
s = re.sub(r'<meta name="claude:search"[^>]*>\n', '', s)
(here / 'docs/index.html').write_text(s)
