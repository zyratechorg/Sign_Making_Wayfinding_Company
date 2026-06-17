import glob, os, re

base = r"c:\Users\prasa\OneDrive\Desktop\SF\june website 2026\Sign_Making_Wayfinding_Company"
files = glob.glob(os.path.join(base, "pages", "*.html")) + [os.path.join(base, "index.html")]

# Pattern: Services li comes before About li — swap them
# Match both nav-item blocks and swap their order
# We target the desktop nav and the offcanvas mobile nav

services_about_pattern = re.compile(
    r'(<li class="nav-item">\s*<a class="nav-link-custom[^"]*" href="[^"]*services\.html[^"]*">Services</a>\s*</li>)'
    r'(\s*)'
    r'(<li class="nav-item">\s*<a class="nav-link-custom[^"]*" href="[^"]*about\.html[^"]*">About</a>\s*</li>)',
    re.DOTALL
)

for f in files:
    content = open(f, encoding='utf-8').read()
    # Swap Services and About — put About first
    new_content = services_about_pattern.sub(r'\3\2\1', content)
    if new_content != content:
        open(f, 'w', encoding='utf-8').write(new_content)
        print(f"Fixed: {f}")
    else:
        print(f"No change: {f}")
