# Email Form Integration (Brevo or ConvertKit)

1) Pick your provider.
2) In the provider dashboard, create a form and copy their embed.
3) Open `index.html` and `funding-finder.html` and paste the embed between:
   `<!-- EMAIL_FORM_START ... -->` and `<!-- EMAIL_FORM_END -->`
4) Remove the fallback `<form>` inside that slot.
5) Deploy again.

## Where to get embeds
- **Brevo:** Contacts → Forms → Create a subscription form → Embed → copy HTML+script.
- **ConvertKit:** Grow → Landing Pages & Forms → Create Form → Embed. Use Script or HTML.

## Double opt-in / GDPR
- Enable double opt-in in your provider if needed.
- Update Privacy Policy email to your support address.
