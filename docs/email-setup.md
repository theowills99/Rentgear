# Email setup

The site reads every address from `RG_CONFIG` near the top of the first `<script>` in `index.html`. Change an address there and it updates everywhere on the page.

## Addresses

| Purpose | Address on the site | Type in GoDaddy | Goes to |
|---|---|---|---|
| Customer service and support | support@rentgear.online | Mailbox | Support team |
| Customer complaints | complaints@rentgear.online | Mailbox, or alias of support | Whoever handles complaints |
| Founder's email | founders@rentgear.online | Mailbox, or forward to both founders | Nicklas and Daniel |
| General company email | hello@rentgear.online | Mailbox | General inbox |
| Newsletter | newsletter@rentgear.online | Sending address only | Not read |
| No-reply (reminders, receipts) | no-reply@rentgear.online | Sending address only | Not read |

If the purchased addresses differ, edit `RG_CONFIG.mail` to match.

Newsletter and no-reply are only for sending. Set them up in the email marketing service, not as inboxes people write to, so newsletter traffic never mixes with support. If replies to them must be caught, forward them to support.

## Setting them up in GoDaddy

1. In GoDaddy, open **Email & Office** and create the mailboxes (or forwards and aliases) in the table above.
2. In the DNS settings for rentgear.online, keep the MX, SPF and DKIM records GoDaddy adds.
3. When you choose an email marketing service (for example Brevo or Mailchimp), verify rentgear.online there and add its SPF and DKIM records to the same DNS zone. Merge SPF into a single `v=spf1 … ~all` record, because a domain can only have one.

## Connecting the forms

The site is static, so its forms need a service to receive them.

- **Contact form:** with `contactEndpoint` empty, the form opens the visitor's email app, addressed to the mailbox for the chosen topic. To send without opening an email app, set `contactEndpoint` to a form service URL (for example Formspree). The form posts `topic`, `to`, `name`, `email` and `message`, so the service can route on `to`.
- **Newsletter:** with `newsletterEndpoint` empty, sign-ups are only saved in the visitor's own browser, as a preview. Set it to your email service's form or API URL. The form posts `email`, `interests` (`list,promo,remind,update`) and `lang`.
- **Welcome email, campaigns and unsubscribe:** set these up in the email service. It should send the welcome email automatically and use one list with four interest groups: new listings, promotions, rental reminders and customer updates. Every email should link to `https://rentgear.online/#prefs`, or to the service's own preference page.

## Admin dashboard

The admin page (footer → **Admin (preview)**, or `#admin`) shows how managing subscribers, campaigns and insurance will work. It only stores data in the browser it runs in and has no login. Before launch, replace it with the email service's dashboard, or put it behind a real login and backend.
