import glob, re, os

base = r"c:\Users\prasa\OneDrive\Desktop\SF\june website 2026\Sign_Making_Wayfinding_Company"
files = glob.glob(os.path.join(base, "pages", "*.html")) + [os.path.join(base, "index.html")]

# Match li items containing coming-soon or 404 links (any whitespace before/after)
coming_soon_pat = re.compile(r'[ \t]*<li class="footer-link-item"><a href="[^"]*coming-soon[^"]*">Coming Soon</a></li>\r?\n', re.IGNORECASE)
error_404_pat   = re.compile(r'[ \t]*<li class="footer-link-item"><a href="[^"]*404[^"]*">404 Error</a></li>\r?\n', re.IGNORECASE)

for f in files:
    content = open(f, encoding='utf-8').read()
    new_content = coming_soon_pat.sub('', content)
    new_content = error_404_pat.sub('', new_content)
    if new_content != content:
        open(f, 'w', encoding='utf-8').write(new_content)
        print(f"Fixed: {f}")
    else:
        print(f"No change: {f}")
