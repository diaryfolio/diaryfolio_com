# Advertising and analytics

DiaryFolio supports optional Google Analytics and one responsive Google AdSense placement. Both integrations are disabled unless their GitHub Actions repository variables are configured.

## Google Analytics

### Configure the build

In the GitHub repository, open **Settings → Secrets and variables → Actions → Variables** and add:

```dotenv
PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

Use a repository variable, not a secret or a `github-pages` environment variable. The build job reads `vars.PUBLIC_GA_MEASUREMENT_ID`. Run **Deploy to GitHub Pages** again after adding or changing the variable.

The measurement ID is intentionally public in generated client-side code. Never place an API credential or account password in a `PUBLIC_*` variable.

### Consent behaviour

When the measurement ID exists, the site initialises Google Consent Mode to `denied` in the document head but does not load Google code. It uses basic consent mode:

- no choice: display the panel and send no analytics request;
- accepted: grant `analytics_storage`, keep all advertising consent denied, and load GA4;
- rejected: remember the rejection and do not load GA4; and
- withdrawn: update consent to denied when Analytics is present, remove accessible `_ga` cookies, and reload without GA4.

The choice is stored in local storage under `diaryfolio-consent-v1` for up to 180 days. The footer Cookie settings button reopens the panel at any time. `/privacy.html` explains the behaviour to visitors.

For local testing, use an uncommitted `.env` file or pass the variable to the build:

```bash
PUBLIC_GA_MEASUREMENT_ID=G-TEST12345 npm run build
npm run preview
```

Before acceptance, confirm there is no request to `googletagmanager.com` or `google-analytics.com` and no `_ga` cookie. After acceptance, confirm that `gtag/js?id=...` loads and that the Network panel shows a request to `google-analytics.com/g/collect`. Test rejection, a subsequent page load, withdrawal through the footer, keyboard focus, and a narrow viewport.

Use the GA4 Realtime report for an ordinary production check. DebugView requires debug mode: connect the site through [Google Tag Assistant](https://tagassistant.google.com/) before opening DebugView. Merely opening the site and accepting analytics does not mark normal events as debug events.

## Google AdSense

The built-in consent panel covers Analytics only. It does not grant advertising storage, user-data, or personalisation consent and is not a substitute for a Google-certified consent-management platform.

Before enabling AdSense:

1. Add `diaryfolio.com` in Google AdSense and complete its review.
2. Confirm that the responsive Display ad unit `default1` is available in the AdSense account for publisher `ca-pub-2929844690681729`.
3. Configure an appropriate certified CMP through AdSense **Privacy & messaging** for UK, EEA, and Swiss traffic.
4. Update the privacy information and test advertising consent separately.
5. Add the exact `ads.txt` line supplied by AdSense.

After those steps, set the GitHub Actions repository variable `PUBLIC_ADS_ENABLED` to `true` and run **Deploy to GitHub Pages** from `main`. The deployment workflow supplies publisher `ca-pub-2929844690681729` and slot `2707723572` for `default1`. The placement uses `data-ad-format="auto"` and full-width responsiveness at the end of each article.

To show only the manual placement, turn off Auto ads for `diaryfolio.com` under **Ads → By site** in AdSense. Google controls Auto ads separately from the article template.

For a local build, pass `PUBLIC_ADS_ENABLED=true`, `PUBLIC_ADSENSE_CLIENT=ca-pub-2929844690681729`, and `PUBLIC_ADSENSE_ARTICLE_SLOT=2707723572` to `npm run build`. After deployment, check the HTML source of an article for the new slot ID and one `adsbygoogle` placement. The homepage, archive, search, and privacy page have no manual ad placements.
