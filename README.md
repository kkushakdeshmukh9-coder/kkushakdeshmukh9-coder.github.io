# GEHA Pune early list

Public pre-registration page for GEHA’s Pune pilot.

- Live page: https://kkushakdeshmukh9-coder.github.io/
- Thank-you page: https://kkushakdeshmukh9-coder.github.io/thanks.html
- Submissions are emailed to **gehahomes@gmail.com** via [FormSubmit](https://formsubmit.co).
- The first submission sends a one-time “Activate Form” email to that address. After you click it, new signups (and any already held, for 30 days) arrive in the inbox.

- Each signup is also added as a row in the private “GEHA pre-registrations” Google Sheet, through the Apps Script web app (code in `sheet/save-signups.gs`) set in `SHEET_URL` in `index.html`. If either the email or the sheet fails, the other still keeps the signup.

This page is not the product, not a public launch, and not an app-store listing.

## Fields collected

Name, email and/or phone, role, Pune locality, budget band, move-in month, consent, and a hidden `source` value (from `?src=` on the link).

## Channel links

Add `?src=` so we can see where signups came from:

- Instagram bio: `?src=ig_bio` — https://kkushakdeshmukh9-coder.github.io/?src=ig_bio
- Feed post: `?src=ig_feed`
- Story: `?src=ig_story`
- Reels 1–5: `?src=ig_reel1` … `ig_reel5`

## Short link

Use https://tinyurl.com/gehapune (opens the page with `?src=ig_bio`). Anything added after it, such as `?ref=GEHA-XXXXX&src=referral`, is passed on, and the last `src` wins. Do not use is.gd: it times out on Indian mobile networks.
