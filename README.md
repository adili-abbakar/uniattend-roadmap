# UniAttend Roadmap Tracker

A static, responsive roadmap tracker built with plain HTML, CSS and vanilla JavaScript.

## Run locally

No installation, database, server or build process is required.

1. Extract/open this folder.
2. Open `index.html` in a modern browser.
3. Start checking off tasks. Progress is saved automatically in that browser.

You can also use VS Code's Live Server extension if you prefer a local development server.

## Features

- Full UniAttend roadmap with milestones 0–10.
- Laravel, website, Flutter, shared and integration work tracks.
- Task and testing checklists.
- Milestone Git branch creation/source/merge guidance.
- Per-milestone notes and status overrides.
- Overall progress calculation.
- Search and status filters.
- JSON export/import backup.
- Responsive desktop and mobile layout.
- No database, backend, framework or build tools.

## Local storage warning

Progress is stored in the browser's `localStorage`. It is specific to the browser profile and local origin. It does not automatically sync between devices or browsers. Export JSON backups regularly, especially before clearing browser data.

When hosting on GitHub Pages, the site's origin changes from the local file origin, so local progress from opening `index.html` directly may not appear on the hosted site. Export a JSON backup locally and import it after opening the GitHub Pages version.

## Publish with GitHub Pages

Create a new GitHub repository, for example `uniattend-roadmap`.

From this folder:

```bash
git init
git add .
git commit -m "feat: create UniAttend roadmap tracker"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/uniattend-roadmap.git
git push -u origin main
```

Then on GitHub:

1. Open the repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`.
5. Save.
6. Wait for GitHub Pages to publish the site.

The public URL will look like:

`https://YOUR-USERNAME.github.io/uniattend-roadmap/`

## Customize

- Edit roadmap content in `js/roadmap.js`.
- Edit appearance in `css/style.css`.
- Edit interactions and page rendering in `js/app.js`.
- Edit local storage and backup behavior in `js/storage.js`.

Keep the project static: do not add credentials, private API keys or sensitive project data to this public repository.
