import pypdf

reader = pypdf.PdfReader(r"c:\Users\HARSHA\OneDrive\Desktop\Agriculture\Hightech Pomegranate Production Practices.pdf")

# Inspect text of pages 5 to 7
for i in range(4, 7):
    print(f"\n--- PAGE {i+1} ---")
    print(reader.pages[i].extract_text())
