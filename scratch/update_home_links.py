import os

pages_dir = r"c:\Users\prasa\OneDrive\Desktop\SF\june website 2026\Sign_Making_Wayfinding_Company\pages"

for filename in os.listdir(pages_dir):
    if filename.endswith(".html") and filename != "index.html":
        filepath = os.path.join(pages_dir, filename)
        with open(filepath, "r", encoding="utf-8") as f:
            content = f.read()
        
        # Replace home-1.html with ../index.html
        updated_content = content.replace("home-1.html", "../index.html")
        
        if updated_content != content:
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(updated_content)
            print(f"Updated: {filename}")
        else:
            print(f"No changes: {filename}")
