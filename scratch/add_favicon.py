import os

pages_dir = r"c:\Users\prasa\OneDrive\Desktop\SF\june website 2026\Sign_Making_Wayfinding_Company\pages"

favicon_link = '  <!-- Favicon -->\n  <link rel="icon" type="image/svg+xml" href="../assets/images/favicon.svg">'

modified_count = 0

for filename in os.listdir(pages_dir):
    if filename.endswith(".html"):
        filepath = os.path.join(pages_dir, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        # Check if favicon is already added
        if "favicon.svg" in content:
            print(f"Favicon already exists in {filename}")
            continue

        # Add favicon link right after <head>
        if "<head>" in content:
            new_content = content.replace("<head>", f"<head>\n{favicon_link}")
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Added favicon to {filename}")
            modified_count += 1
        else:
            print(f"Could not find <head> in {filename}")

print(f"Finished adding favicon to {modified_count} files.")
