# cPanel static deployment

The Melayan website is a static Next.js export. Production does **not** need Node.js, Passenger, `next start`, or `.next/standalone`.

```text
Local machine
  npm install
  npm run typecheck
  npm run lint
  npm run build
  out/
    archive contents of out/
      upload to the domain document root
        extract
          done
```

There should be:

- NO `npm install` on cPanel
- NO `next build` on cPanel
- NO Node process
- NO Passenger
- NO restart required for the static frontend

## 1. Build locally

From the repository root:

```bash
npm install
npm run typecheck
npm run lint
npm run build
```

The deployable frontend is `out/`, including HTML, CSS, JS, images, and `contact.php`.

Confirm `out/index.html` exists. Do not upload `.next/` or `node_modules/`.

## 2. Confirm the document root

Do not assume `/apps/melayan-web-app` is the production document root.

In cPanel:

1. Open **Domains**
2. Select **melayanmanufacturing.com**
3. Note **Document Root**

Examples may include `/home/USERNAME/public_html` or a domain-specific directory. Upload into the document root actually configured for this domain.

## 3. Upload the static site

1. Archive the **contents** of `out/` (not the `out` folder itself, unless you intend to extract that folder).
2. Upload the archive to the domain document root.
3. Extract so that `index.html` sits at the domain root.
4. Confirm `contact.php` is in the same document root (`https://melayanmanufacturing.com/contact.php`).

If `contact.php` is missing from `out/`, copy `deployment/contact.php` (or `public/contact.php`) into the document root.

## 4. Remove the old Node / Passenger app

The previous Node hosting must not stay active.

1. Destroy the old application in cPanel **Node.js Selector**.
2. Confirm cPanel removes its Passenger directives.
3. Inspect the domain `.htaccess`.
4. Remove only obsolete Passenger/Node directives if they remain, such as:

   ```apache
   PassengerAppRoot ...
   PassengerBaseURI /
   PassengerNodejs ...
   PassengerAppType node
   PassengerStartupFile server.js
   ```

5. Preserve unrelated SSL, PHP, security, and rewrite rules.
6. Do **not** delete the entire `.htaccess` blindly.

Optional: add `ErrorDocument 404 /404.html` if the domain does not already map unknown URLs to the static 404 page. See `deployment/htaccess.static.example`.

## 5. Configure contact email (PHP + Resend)

Forms POST JSON to `/contact.php`. That PHP file calls Resend. The Resend API key must never appear in `out/`, `public/`, browser JavaScript, or `NEXT_PUBLIC_*` variables.

### Rotate the old key

The previous Resend API key has been visible during deployment/debugging. **Rotate the old Resend API key and use a newly generated key.** Do not reuse the old key.

### Store secrets outside the web root

Copy `deployment/resend-config.example.php` to a private path such as:

```text
/home/CPANEL_USER/private/melayan-resend.php
```

Edit the copied file on the server only:

```php
<?php

return [
    'resend_api_key' => 'REPLACE_ON_SERVER',
    'from_email' => 'noreply@melayanmanufacturing.com',
    'to_email' => 'contact@melayanmanufacturing.com',
];
```

`from_email` must use a domain verified in Resend. `to_email` is the destination inbox for contact, quote, agent, and corporate enquiries. If `to_email` is still a placeholder, `contact.php` defaults to `contact@melayanmanufacturing.com`.

`contact.php` looks for:

```text
$HOME/private/melayan-resend.php
{document root parent}/private/melayan-resend.php
{document root parent}/melayan-resend.php
```

Never place `melayan-resend.php` inside `public_html` or any publicly served directory.

PHP `curl` must be enabled so the handler can call `https://api.resend.com/emails`.

### If the form still shows "We could not send your request right now"

1. Confirm the private config file exists and is readable by PHP.
2. Confirm `resend_api_key`, `from_email`, and `to_email` are valid.
3. In Resend, verify the sending domain used by `from_email`.
4. Check cPanel/PHP error logs for entries prefixed with `[melayan-contact]`.
   The handler logs Resend HTTP failures and transport errors there.
5. Ensure outbound HTTPS requests to `api.resend.com` are allowed by hosting/firewall policy.

## 6. Production result

```text
Browser
  → melayanmanufacturing.com
  → LiteSpeed / Apache
  → static files (HTML, CSS, JS, images)

Contact form
  → POST /contact.php
  → Resend
```

Not required:

- Passenger
- Node.js runtime
- Next.js production server
- `server.js`
- `.next/standalone`
- PM2
- Docker

## Local preview

After `npm run build`:

```bash
npx serve out
```

This confirms routes, images, and navigation. Form email delivery still needs PHP + Resend and will not send from `npx serve`.
