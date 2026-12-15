# Development and maintenance

## Run locally

From the repository root, run `python3 -m http.server 5500`, then open [localhost:5500](http://localhost:5500). Python 3 is only a development-server option; VS Code Live Server also works. Stop the server with Ctrl+C. No package installation or build is required to serve this checkout.

## Implementation and boundaries

HTML/CSS sign-up form study with a small script. `script.js` drives the password toggles, custom error messages, password checklist and completeness indicator. No accounts are created. The form has no submission service; use dummy values only.

## Make changes

Edit labels, helper text, and requirements in `index.html`; edit spacing, colors, and focus states in `styles.css`; edit the checks and messages in `script.js`.

## Source map

- [`index.html`](../index.html)
- [`styles.css`](../styles.css)
- [`script.js`](../script.js)

## Verification

No automated test command is provided by this repository. The following manual checks are a checklist, not a claim that browser QA has been completed.

1. Tab through every input and button; confirm each input has a visible label and focus indicator.
2. Submit empty fields and an invalid email and check the error messages. Type a password and confirm that the checklist and progress bar update and that Show reveals it.
3. Inspect the browser console and Network panel for missing assets or script errors; check keyboard access, phone width, and 200% zoom.

## Deployment

Serve the tracked HTML, CSS, JavaScript, and required assets from a static host, preserving relative paths and filename case. There is no application server or environment-variable configuration in this checkout. Verify the actual deployment URL, external resources, and the checks below after publishing. A repository existing on GitHub does not by itself prove Pages is enabled.

## Keep documentation current

Update the README and this guide when entry points, dependencies, behavior, or deployment steps change. Record commands actually run and distinguish them from pending manual checks.
