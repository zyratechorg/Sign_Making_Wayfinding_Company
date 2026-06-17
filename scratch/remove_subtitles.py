import os
import re

pages_dir = r"c:\Users\prasa\OneDrive\Desktop\SF\june website 2026\Sign_Making_Wayfinding_Company\pages"

modified_count = 0

for filename in os.listdir(pages_dir):
    if filename.endswith(".html"):
        filepath = os.path.join(pages_dir, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        new_content = content
        
        # Replace occurrences in various formats if any
        # We replace 'Home 1 (Classic)' -> 'Home 1' and 'Home 2 (Creative)' -> 'Home 2'
        # Also handling any whitespace around it just in case
        new_content = new_content.replace("Home 1 (Classic)", "Home 1")
        new_content = new_content.replace("Home 2 (Creative)", "Home 2")

        if new_content != content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Updated {filename}")
            modified_count += 1
        else:
            print(f"No changes in {filename}")

print(f"Finished updating {modified_count} files.")
