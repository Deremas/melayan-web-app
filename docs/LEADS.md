# Public enquiries and email delivery

Contact, quote, corporate-supply, and agent forms submit through Server Actions using POST semantics. Zod validates every submission on the server, and personal values never appear in route query parameters.

Accepted submissions are emailed immediately through Resend. Each form provides a `submissionKey` UUID that becomes the Resend idempotency key, so retries do not create duplicate notifications.

All notifications are addressed to Ayub at `Ayubgwg@gmail.com`. Production delivery requires `RESEND_API_KEY` and a verified `LEAD_EMAIL_FROM`.

If email delivery fails, the form returns an error and asks the visitor to try again or email Ayub directly. There is no website database queue for retries.

Leads remain website enquiries. No submission automatically creates an ERP customer, agent, order, or operational record.
