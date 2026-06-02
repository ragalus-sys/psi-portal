import zipfile
import xml.etree.ElementTree as ET
import os

files = ["PSI PORTAL Documentation.docx", "PSI PORTAL v2.0.docx"]
base = r"c:\Users\ragal\Desktop\PSI PORTAL"
out_file = os.path.join(base, "extracted_docs.txt")

with open(out_file, 'w', encoding='utf-8') as out:
    for fname in files:
        fpath = os.path.join(base, fname)
        if os.path.exists(fpath):
            out.write(f"\n{'='*60}\n")
            out.write(f"FILE: {fname}\n")
            out.write(f"{'='*60}\n\n")
            z = zipfile.ZipFile(fpath)
            tree = ET.parse(z.open('word/document.xml'))
            ns = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
            
            for p in tree.iter(f'{ns}p'):
                texts = []
                for t in p.iter(f'{ns}t'):
                    if t.text:
                        texts.append(t.text)
                line = ''.join(texts)
                if line.strip():
                    out.write(line + '\n')
            z.close()

print(f"Extracted to {out_file}")
