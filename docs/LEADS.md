# Public enquiries and email delivery

Contact, quote, corporate-supply, and agent forms submit through Server Actions using POST semantics. Zod validates every submission on the server, and personal values never appear in route query parameters.

Each accepted submission is written transactionally to the generic `leads` table, its typed detail table, and an EMAIL delivery record. Submission keys make retries idempotent.

All notifications are addressed to Ayub at `Ayubgwg@gmail.com`. Production delivery requires `RESEND_API_KEY` and a verified `LEAD_EMAIL_FROM`. `LEAD_NOTIFICATION_EMAIL` may be set explicitly but defaults to Ayub’s address.

Email failure does not discard the enquiry. The delivery remains retryable with:

```bash
npm run notifications:process
```

Leads remain website enquiries. No submission automatically creates an ERP customer, agent, order, or operational record.
