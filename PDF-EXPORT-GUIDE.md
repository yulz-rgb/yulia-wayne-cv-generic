# CV to PDF Export Guide

## Option 1: Using Your Browser (Quickest)

1. Open `Yulia & Wayne CV.html` in your browser
2. Click the **"Print / Save PDF"** button (top center)
3. In the print dialog, choose **"Save as PDF"**
4. Name it `Yulia-Wayne-CV.pdf` and save

This preserves all the design and formatting perfectly.

## Option 2: Using Node.js Script (Automated)

If you want to automate PDF generation:

### Setup
```bash
cd "/Users/lana/Desktop/Yulia/01 - Yacht Work/CV"
npm install puppeteer
```

### Generate PDF
```bash
node generate-pdf.js
```

This creates `Yulia-Wayne-CV.pdf` automatically.

## Making the PDF Editable

Once you have the PDF file, you can make it editable by:

### Option A: Add Form Fields (Recommended)
Use a PDF editor to add form fields:
- **Mac**: Preview app (File > Export as > Quartz Filter > Add Form Fields)
- **Online**: ilovepdf.com, smallpdf.com, or pdfrectangle.com
- **Desktop**: Adobe Acrobat Pro, PDFtk, or Foxit PhantomPDF

### Option B: Use an Editable Template
Convert the PDF to a Word document (.docx) that you can edit:
- Upload to smallpdf.com or ilovepdf.com
- Choose "PDF to Word"
- Download and edit in Microsoft Word or Google Docs

### Option C: Keep HTML Version
The HTML version is actually more flexible for editing. You can:
1. Edit the HTML directly in any text editor
2. Adjust content in `Yulia & Wayne CV.html`
3. Change colors and styling in `styles.css`
4. Export to PDF again when ready

## What's Included

- `Yulia & Wayne CV.html` — Main CV (5 pages)
- `styles.css` — All styling and layout
- `tweaks.jsx` — Settings panel (QR codes, colors)
- `tweaks-panel.jsx` — UI controls
- `image-slot.js` — Photo drop zones
- `generate-pdf.js` — Automated PDF script (optional)

## Tips for Editing

If you edit the HTML:
1. Update text directly in the HTML file
2. Adjust the CSS for colors/fonts in `styles.css`
3. Modify the TWEAK_DEFAULTS in `tweaks.jsx` for QR codes or accent colors
4. Re-export to PDF when done

All changes persist in the HTML and can be exported to PDF at any time.
