import { copyFile } from 'node:fs/promises'

// GitHub Pages needs index.html, while source.html remains Vite's editable entry.
await copyFile('dist/source.html', 'dist/index.html')
