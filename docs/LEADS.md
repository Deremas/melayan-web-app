# Public enquiries and email delivery

Contact, quote, corporate-supply, and agent forms submit JSON to `/contact.php` without a page reload. Zod validates every submission in the browser, and the PHP handler validates again before calling Resend. Personal values never appear in route query parameters.

A `submissionKey` UUID is generated in the browser at submit time and used as the Resend idempotency key, so retries do not create duplicate notifications. That UUID is not baked into the static HTML at build time.

The Resend API key and destination mailbox live in a private PHP config file outside the web root, for example `/home/CPANEL_USER/private/melayan-resend.php`. Never put `RESEND_API_KEY` in `NEXT_PUBLIC_*`, `out/`, or client JavaScript.

**Rotate the old Resend API key and use a newly generated key.** The previous key was visible during deployment/debugging.

If email delivery fails, the form shows an error and asks the visitor to try again or email Ayub directly.

Leads remain website enquiries. Submission does not create an operational record.

See [CPANEL_STATIC_DEPLOYMENT.md](../CPANEL_STATIC_DEPLOYMENT.md).
