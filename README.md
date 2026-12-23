# CV & Resume Builder

A clean, zero-dependency, browser-based CV & Resume Builder with a two-column timeline layout, live A4 preview, direct inline editing, custom sections, and print-to-PDF export.

## Features
- **Full CV & Compact Resume Modes**: Switch between a spacious multi-page CV and a tighter compact resume layout.
- **Dual Editing**: Edit via the structured left sidebar or click directly on any text in the live A4 preview (`contenteditable`).
- **Custom Sections**: Add new sections (Certifications, Volunteering, Publications, etc.) in Timeline, List, or Paragraph format.
- **Photo Upload**: Click the photo slot in the header or use the sidebar to upload/replace a profile photo.
- **JSON Export / Import & Auto-Save**: Automatically saves to `localStorage`, with one-click JSON backup and restore.
- **Clean A4 PDF Export**: Built-in `@media print` rules hide all editor controls and export a clean PDF via **Download / Print PDF → Save as PDF**.

## Run Locally
```bash
python -m http.server 8080
```
Then open **http://localhost:8080** in your browser.
