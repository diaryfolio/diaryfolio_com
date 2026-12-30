# DiaryFolio

DiaryFolio is a static Astro technical blog migrated from a Google Takeout Blogger export. It preserves the original `.html` article URLs and is designed to deploy to GitHub Pages at `https://diaryfolio.com`.

The owner handles branching, commits, pull requests and deployment. Agents
edit and validate files in the supplied checkout and leave them unstaged.

## Run locally

```bash
npm ci
npm run dev
```

Open the local URL printed by Astro, normally `http://localhost:4321`. To test the exact production output:

```bash
npm run build
npm run preview
```

## Content

- Article source: `content/posts/`
- Imported images: `public/assets/images/original/`
- Unmatched image report: `data/unmatched-images.csv`
- Legacy URL inventory: `redirects/legacy-urls.csv`

The historical Takeout import is complete. Edit the Markdown files directly for future revisions; do not rerun the importer over the migrated archive.

For every new article, add [expandable Research notes](docs/design/design-system.md#research-notes)
at the end and link to them near the start. The notes live in the article
Markdown and include a worked check, assumptions and source links.
The site adds the **Research** tag automatically from the notes disclosure.
Choose one or two [article topics](docs/design/design-system.md#article-topics)
for `labels`. Use optional `search_terms` for useful aliases and abbreviations.

## GitHub Pages deployment

The workflow at `.github/workflows/deploy-pages.yml` builds and deploys `dist/` whenever `main` is updated. In the GitHub repository:

1. Open **Settings → Pages**.
2. Select **GitHub Actions** as the source.
3. Set the custom domain to `diaryfolio.com` and enable HTTPS after GitHub provisions the certificate.
4. Merge the tested changes into `main` or run the workflow manually.

`public/CNAME` records the intended custom domain in the deployed artifact, but the custom-domain value in **Settings → Pages** is authoritative for a GitHub Actions deployment. The `github.io` project URL becomes the hosting endpoint, while visitors and search engines use `diaryfolio.com`.

## Cloudflare DNS for GitHub Pages

Remove the existing Worker custom-domain record for the apex before changing DNS. Then create these records in Cloudflare:

| Type | Name | Value | Proxy while provisioning |
| --- | --- | --- | --- |
| A | `@` | `185.199.108.153` | DNS only |
| A | `@` | `185.199.109.153` | DNS only |
| A | `@` | `185.199.110.153` | DNS only |
| A | `@` | `185.199.111.153` | DNS only |
| CNAME | `www` | `diaryfolio.github.io` | DNS only |

Keep the records DNS-only until GitHub reports the custom domain and HTTPS certificate as healthy. GitHub will redirect `www.diaryfolio.com` to the configured apex domain.

## Analytics and advertising

The build supports Google Analytics and one responsive article-end AdSense placement. Configure the integrations through GitHub **Actions repository variables**:

```text
PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
PUBLIC_ADS_ENABLED=true
```

The deployment workflow supplies the publisher and slot IDs for the `default1` AdSense unit. Local builds are tracking-free by default. AdSense must approve `diaryfolio.com` before ads can appear, and privacy and consent requirements must be completed first. See `docs/advertising-and-analytics.md`.

When Analytics is configured, DiaryFolio uses basic consent mode: the Google tag is not loaded until the visitor accepts optional analytics. The footer provides a permanent privacy link and cookie-settings control. The built-in consent flow does not authorise AdSense; keep advertising disabled until its separate CMP requirements are satisfied.

## Design and migration notes

- [Design documentation index and update contract](docs/design/README.md)
- [Design decision log](docs/design/decisions.md)
- [Website audit](docs/design/website-audit.md)
- [Technical-blog design system](docs/design/design-system.md)
- [GitHub Pages and Cloudflare runbook](docs/design/github-pages-cloudflare.md)
- [Content migration](docs/content-migration.md)
- [Advertising and analytics](docs/advertising-and-analytics.md)
