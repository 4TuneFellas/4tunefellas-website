# 4Tune Fellas website starter

Modern responsive static site designed for Cloudflare Pages, with a Decap CMS configuration scaffold.

## Important before publishing
- Replace `assets/logo.png`, `assets/hero.jpg`, `assets/guitarist.jpg`, `assets/bassist.jpg`, and `assets/drummer.jpg` with the band's ORIGINAL images. Do not use AI-altered faces. Files are deliberately NOT included.
- Add actual YouTube URLs and confirmed future concert dates. No upcoming gigs have been invented.
- `/admin` is NOT functional yet. Configure a secure GitHub OAuth gateway and replace the placeholders in `admin/config.yml`. Do not put secrets in this public repository. GitHub OAuth authentication does not come automatically with Cloudflare Pages. A trusted hosted OAuth service or a properly deployed OAuth gateway is required.
- The site uses root-relative URLs, so preview it via a local HTTP server, not by double-clicking index.html.

## Upload to GitHub
Unzip, then use GitHub **Add file > Upload files** and drag the CONTENTS of this folder (not the ZIP). Keep folder structure.

## Deploy to Cloudflare Pages
Connect GitHub repository; Framework preset: None; build command: blank; output directory: `/` (repository root). Publish to a temporary pages.dev URL first. Connect 4tunefellas.com only after testing.

## Editing content before CMS login is set up
GitHub > content/site.json > pencil icon > edit > Commit changes. For image paths, upload files to assets/uploads and use `/assets/uploads/filename.jpg`.

## Design notes
Real official logo and original photos are required for final look. This is a functional first build with placeholders until those files are added.
