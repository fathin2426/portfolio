# Fhatheen — Personal Portfolio

A lightweight, responsive portfolio built with semantic HTML, CSS, and vanilla JavaScript. No build step or framework is required.

## Run locally

Open `index.html` in a browser. For a local web server, run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Edit portfolio content

Update `assets/js/content.js`:

- Add skills to the relevant `items` arrays. Add only skills you are actively comfortable representing.
- Add completed projects to `projects`. Each project can have `name`, `description`, `technologies`, `image`, `imageAlt`, `github`, and `demo`. Use real URLs; missing links are not rendered.
- Fill in education fields.
- Add achievements with `title`, `description`, optional `date` and `link`.
- Add `contact.email`, `contact.linkedin`, and `contact.github`. Social links appear after a valid email is provided.

Use images in `assets/images/` and refer to them with paths such as `assets/images/project.png`. Project image links may also be absolute HTTPS URLs.

## Visitor counter setup

The counter is optional. `assets/js/main.js` contains a small integration for CountAPI's public hit endpoint. Put a namespace and key you control in `visitorCounter` in `assets/js/content.js`; the site sends a hit on each page load. These are public identifiers, not secret credentials. The service controls availability, counter retention, and its API behavior; if it is unavailable, the portfolio simply hides the count. Confirm the service endpoint and terms before relying on it for production analytics. For a more durable or privacy-sensitive counter, use a static hosting analytics product or a small server-side endpoint instead.

## Publish with GitHub Pages

1. Create a GitHub repository and add these files to its root.
2. Commit and push the default branch.
3. In the repository, open **Settings → Pages** and select **Deploy from a branch**, your default branch, and `/ (root)`.
4. Save and use the Pages URL shown there. Replace the Open Graph image URL with an absolute site URL if you want reliable social previews after deployment.

The project is static-hosting friendly; no secret credentials or build tools are required. Do not commit private keys or credentials.
