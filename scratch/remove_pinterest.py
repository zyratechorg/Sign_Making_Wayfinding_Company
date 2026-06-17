import os
import re

pages_dir = r"c:\Users\prasa\OneDrive\Desktop\SF\june website 2026\Sign_Making_Wayfinding_Company\pages"
modified_count = 0

# Regex to match the Pinterest anchor tag
# Example: <a href="#" class="text-white-50" aria-label="Pinterest"><i class="bi bi-pinterest fs-5"></i></a>
pinterest_pattern = re.compile(r'\s*<a[^>]*aria-label="Pinterest"[^>]*>.*?</a>', re.IGNORECASE)

for filename in os.listdir(pages_dir):
    if filename.endswith(".html"):
        filepath = os.path.join(pages_dir, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        new_content = pinterest_pattern.sub('', content)

        if new_content != content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Removed Pinterest icon from {filename}")
            modified_count += 1
        else:
            print(f"No Pinterest icon found in {filename}")

print(f"Finished updating {modified_count} files.")
