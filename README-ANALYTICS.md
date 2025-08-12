# Analytics Setup (Consent-aware)

This site ships with a consent-aware analytics loader.

## How it works
- The cookie banner sets a consent key (`ff_cc_v1`) when the user presses **Accept**.
- `analytics-loader.js` only loads analytics **after** consent.
- If consent was already given, analytics loads immediately.

## Configure
Edit both `index.html` and `funding-finder.html` and set:
```html
<script>
window.__analytics = {
  plausibleDomain: "YOUR_DOMAIN.com", // e.g., fundingfinder.example
  ga4Id: "G-XXXXXXX"
};
</script>
<script src="/analytics-loader.js" defer></script>
```
- Use **Plausible** by setting `plausibleDomain` (domain must match your Plausible project).
- Use **GA4** by setting `ga4Id` (format `G-XXXX`). You can set both.

## Notes
- IP anonymization is enabled for GA4 in the loader.
- If your region requires prior consent for analytics, do not set these values until your banner is active.
