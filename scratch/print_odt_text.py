import zipfile
import xml.etree.ElementTree as ET
import os

odt_path = '/home/pisitpong/China-v2/docs/references/hsk/sources/Untitled 1.odt'
output_path = '/home/pisitpong/China-v2/scratch/odt_text.txt'

if not os.path.exists(odt_path):
    print(f"Error: {odt_path} does not exist")
    exit(1)

try:
    with zipfile.ZipFile(odt_path) as z:
        content_xml = z.read('content.xml')
        root = ET.fromstring(content_xml)
        
        # NS map for ODF
        ns = {
            'text': 'urn:oasis:names:tc:opendocument:xmlns:text:1.0',
            'office': 'urn:oasis:names:tc:opendocument:xmlns:office:1.0'
        }
        
        paragraphs = []
        for p in root.findall('.//text:p', ns):
            text = "".join(p.itertext()).strip()
            if text:
                paragraphs.append(text)
                
        with open(output_path, 'w', encoding='utf-8') as f:
            f.write('\n'.join(paragraphs))
            
        print(f"Successfully extracted {len(paragraphs)} paragraphs to {output_path}")
except Exception as e:
    print(f"Error: {e}")
