# Jacqueline Williams Portfolio

1. Extract the ZIP.
2. Open the extracted folder in VS Code with **File → Open Folder**.
3. Open `index.html` with Live Server, or open the file directly in a browser.

The site requires no installation, build step or external assets. Keep the file and folder structure intact when moving or uploading it.

| Path | Contents |
| --- | --- |
| `index.html` | Portfolio copy, projects, contact links and skill disclosures |
| `styles.css` | Responsive layouts, type and colour palettes |
| `site.js` | Mobile navigation |
| `assets/` | Project images, local fonts and font licences |
| `audit/` | Desktop and mobile Lighthouse reports and axe results |

## Design

The desktop theme uses black, ivory, rose and gold. Below 768 CSS pixels at the default font size, the mobile theme uses a light champagne background, dark text and deep rose accents. Playfair Display and Source Sans 3 are self-hosted. Skill disclosures use native HTML and work without JavaScript.

## Verification

Lighthouse 13.6.0, served locally in Chromium.

| Category | Desktop | Mobile |
| --- | ---: | ---: |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| Agentic Browsing | 100 | 100 |

Axe 4.14.1 detected zero violations across the tested WCAG 2.2 AA rule set in five states, including the open mobile menu and open skill disclosures. Its contrast review flags were checked against the mobile menu text and surface (15.78:1) and the light footer text against the lightest desktop footer gradient stop (8.90:1).

Browser checks covered 320–1440 CSS pixels, text enlargement to 200% at 320 pixels, keyboard activation of all 19 skills, skip-link focus, mobile menu activation and Escape, hero links, and asset loading. The desktop and mobile hero were visually reviewed. Screen-reader testing and checks of a deployed URL remain unverified.
