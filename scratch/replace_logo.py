import os
import re

pages_dir = r"c:\Users\prasa\OneDrive\Desktop\SF\june website 2026\Sign_Making_Wayfinding_Company\pages"

svg_logo = """<svg class="logo-svg" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="logoCopper" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#F5A87B"/>
                <stop offset="50%" stop-color="#C87941"/>
                <stop offset="100%" stop-color="#884218"/>
              </linearGradient>
              <linearGradient id="logoTitanium" x1="32" y1="0" x2="0" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.9"/>
                <stop offset="100%" stop-color="#8A9BB0" stop-opacity="0.3"/>
              </linearGradient>
            </defs>
            <circle cx="16" cy="16" r="14" fill="url(#logoCopper)" opacity="0.04"/>
            <path d="M16 4V28" stroke="url(#logoTitanium)" stroke-width="1" stroke-dasharray="2 2" opacity="0.5"/>
            <path d="M4 16H28" stroke="url(#logoTitanium)" stroke-width="1" stroke-dasharray="2 2" opacity="0.3"/>
            <path d="M16 6L25 11.2V20.8L16 26L7 20.8V11.2L16 6Z" stroke="url(#logoCopper)" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M16 9L22 13V19L16 23L10 19V13L16 9Z" fill="url(#logoCopper)" opacity="0.15"/>
            <path d="M16 9L22 12.5V16L16 12.5L10 16V12.5L16 9Z" fill="url(#logoCopper)"/>
            <path d="M16 16L22 19.5V23L16 19.5L10 23V19.5L16 16Z" fill="url(#logoCopper)" opacity="0.85"/>
            <path d="M15 8H17V24H15V8Z" fill="url(#logoTitanium)" opacity="0.85"/>
            <circle cx="16" cy="9" r="1" fill="#FFFFFF"/>
            <circle cx="16" cy="16" r="1" fill="#FFFFFF"/>
            <circle cx="16" cy="23" r="1" fill="#FFFFFF"/>
          </svg>"""

# Normalize spaces for the SVG to fit neatly inline
svg_logo_inline = re.sub(r'\s+', ' ', svg_logo).strip()

old_icon_pattern = r'<i class="bi bi-signpost-split-fill"\s+style="color:\s*var\(--secondary-color\);\s*margin-right:\s*8px;"></i>'

modified_count = 0

for filename in os.listdir(pages_dir):
    if filename.endswith(".html"):
        filepath = os.path.join(pages_dir, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        new_content = content
        
        # 1. Replace the bootstrap icon in all regular places
        new_content = re.sub(old_icon_pattern, svg_logo_inline, new_content)

        # 2. For login and register pages, replace the raw text logo block with logo + text
        if filename in ["login.html", "register.html"]:
            auth_logo_pattern = r'(class="navbar-brand-custom justify-content-center mb-3 d-flex"[^>]*>\s*)SIGNOVA'
            new_content = re.sub(auth_logo_pattern, rf'\1{svg_logo_inline}SIGNOVA', new_content)

        if new_content != content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Updated {filename}")
            modified_count += 1
        else:
            print(f"No changes in {filename}")

print(f"Successfully updated {modified_count} files.")
