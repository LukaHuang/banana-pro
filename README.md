# Awesome Nano-Banana-Pro Gallery

This is a Next.js application showcasing prompts and images for Nano-Banana-Pro.

## Adding a New Case

1. Create a new folder in `public/cases/` with a unique number (e.g., `185`).
2. Add `case.yml` with the following structure:
   ```yaml
   title: Your Title
   capability_type: Tag
   prompt: |
     Your prompt here
   image: case.jpg
   source_links:
     - url: https://source.url
   ```
3. Add `ATTRIBUTION.yml` (optional but recommended):
   ```yaml
   prompt_author: Author Name
   ```
4. Add your image file (e.g., `case.jpg`) to the folder.

## Running Locally

```bash
npm run dev
```
