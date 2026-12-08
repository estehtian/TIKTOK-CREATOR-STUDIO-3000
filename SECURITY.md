# Security Policy

## Reporting

Do not publish vulnerabilities, credentials, access tokens, or personal data in public issues. Contact the repository owner privately through GitHub's security reporting features when available.

## Credential handling

- Never commit API keys, OAuth client secrets, access tokens, refresh tokens, or private signing keys.
- Keep secrets in the deployment platform's server-side secret manager.
- Do not place privileged credentials in browser JavaScript or static HTML.
- Rotate any credential that has been exposed.

## Integrations

Only use documented and authorized TikTok developer APIs. Do not scrape private endpoints, bypass access controls, automate engagement, or impersonate the official TikTok application.
