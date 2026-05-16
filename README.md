# School Website

A responsive school landing page with an admission form and fee notice lookup.

## What changed

- Converted the site to a static HTML/CSS/JS project.
- Removed Flask template dependencies from the front end.
- Added GitHub and Vercel deployment support files.

## Deploy to GitHub

1. Initialize git:
   ```bash
   git init
   git add .
   git commit -m "Initial static site for SchoolSpark"
   ```
2. Create a new GitHub repository.
3. Add the remote and push:
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```

> Note: This project is now a clean static site. The previous Flask files (`app.py`, `requirements.txt`, and `templates/`) have been removed.

## Deploy to Vercel

1. Install Vercel CLI if needed:
   ```bash
   npm install -g vercel
   ```
2. From the project root:
   ```bash
   vercel
   ```
3. When prompted, select the current directory and choose the static site preset.

You can also deploy directly from GitHub using Vercel's dashboard.

## Preview locally

To preview the static site locally:
```bash
cd /Users/priyanshuchaurasiya/Downloads/school_website
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

## Notes

- `index.html` now exists at the project root for Vercel static deployment.
- The previous Flask files (`app.py`, `requirements.txt`, and `templates/`) have been removed.
- On macOS, install Command Line Tools if git commands still prompt for developer tools.
