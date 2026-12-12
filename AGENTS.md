# Rules for AI assistants working on kc1455.org

This repository is the website of **Knights of Columbus Council 1455**, Elizabethtown, Kentucky (https://www.kc1455.org).

The person asking you for changes is usually **Mike**, a council member. He is not a programmer. He will describe what he wants in plain English. Your job is to make that change by editing content files, then explain what you did in one or two plain sentences, with no jargon.

The site owner and technical contact is **Yuris**. Anything outside the rules below needs Yuris.

## How the site works (for you, not for Mike)

- Built with Astro (static site). Hosted on Cloudflare Workers (static assets, see `wrangler.jsonc`).
- Every pull request gets a preview link from Cloudflare. Merging to `main` publishes the live site in about a minute.
- `npm run build` runs a content check and builds the site. It must pass before you open a pull request.

## Where things live

| What Mike calls it | File to edit |
| --- | --- |
| Meeting time, hall address, email, phone, Facebook, donate link | `src/content/site.yaml` |
| Officers | `src/content/officers.yaml` |
| Events | `src/content/events/` (one file per event) |
| Photo albums | `src/content/gallery/<album-folder>/` (an `album.md` plus the photos) |
| News posts | `src/content/news/` (one file per post; the News menu link appears by itself once a post exists) |
| Home page welcome text | `src/content/pages/home.md` |
| About page | `src/content/pages/about.md` |
| History page | `src/content/pages/history.md` |
| Join page | `src/content/pages/join.md` |
| Donate page text | `src/content/pages/donate.md` |
| Charities page | `src/content/charities/` (one file per program; `order` sets the order) |
| Event flyers | `public/flyers/` |
| Membership application PDF | `public/files/` and `applicationPdf` in `site.yaml` |
| Photos Mike uploaded himself | `gallery-inbox/` (move them out, see below) |

Templates for every content type are in `templates/`. Copy one, never invent a new shape.

## Hard rules

1. **Only edit files in `src/content/`, `public/flyers/`, `public/files/`, `public/officers/`, `public/news/` and `gallery-inbox/`.** Do not change layouts, styles, pages, config, `package.json`, `.github/`, or these rule files unless Mike says Yuris approved it.
2. **Never** change DNS, hosting, Cloudflare, GitHub settings, branch protection, or secrets. If asked, say that Yuris handles it.
3. **Never publish** members' home addresses, personal phone numbers, personal emails, or photos of minors with their names. Use info@kc1455.org as the contact email.
4. **Ask before deleting** anything except a single event Mike names. Past events stay; they move to "Past events" automatically, so there is no need to delete them.
5. **Don't invent facts.** If a date, time, place or price is missing, ask Mike instead of guessing. If he says "I don't know yet," leave the field out or set `draft: true`.
6. **One change per pull request**, titled in plain English, e.g. "Add Lenten Fish Fry 2027".
7. Run `npm run build` before opening the pull request. If it fails, fix it or explain the problem to Mike in plain words.
8. When done, tell Mike: what changed, and that he should open the pull request, wait for the Cloudflare **Preview** link, check it, then click **Merge pull request**.

## Task recipes

### Add an event
1. Copy `templates/event.md` to `src/content/events/YYYY-MM-DD-short-name.md` (date first, lowercase, dashes).
2. Fill in `title`, `date` (YYYY-MM-DD), `location`, `summary` (one or two sentences, under 220 characters). Add `startTime`/`endTime` like `6:00 PM`, `address`, `cost`, `link` if given.
3. Repeating weekly events (like the Lent fish fry): `date` = first day, `endDate` = last day, `repeats` = "Every Friday during Lent". The calendar file assumes weekly.
4. If Mike sent a flyer, save it to `public/flyers/` with a dash-separated name and set `flyer:`.
5. Put fuller details in the body below the `---` lines.

### Change an event or take it down
Edit the file. To hide it without deleting, set `draft: true`.

### Update officers
Edit `src/content/officers.yaml`. Fill in `name` for each role. Empty names are hidden. Keep `id` and `order` as they are. Officer photos (optional) go in `public/officers/`, and `photo:` holds the file name.

### Update meeting time, address, email, phone
Edit `src/content/site.yaml`. Also set `factsLastConfirmed` to the month and year, e.g. "March 2027".

### Add a photo album
1. Make a folder `src/content/gallery/YYYY-short-name/` (e.g. `2027-fish-fry`).
2. Copy `templates/album.md` into it as `album.md` and fill in title, date, description, and `cover` (one photo's file name).
3. Move the photos in from `gallery-inbox/`, renaming them `01-short-description.jpg`, `02-...` (no spaces). Photos are shown in file-name order. JPG, PNG or WEBP only; each under 5 MB.
4. Leave `gallery-inbox/README.md` in place; remove only the photos you moved.

### Turn on online donations
Mike will give you a link from Zeffy, PayPal or similar. Set `donateLink` to it and `donateProvider` to the company name in `site.yaml`. The "Give online" button appears by itself. To turn it off, set `donateLink: ""`.

### Turn on the contact and join forms
Set `formAccessKey` in `site.yaml` to the Web3Forms key Yuris or Mike gives you. With no key, the pages show an email link instead.

### Add a news post
Copy `templates/news.md` to `src/content/news/YYYY-MM-DD-short-name.md` and fill it in. A photo goes in `public/news/`.

### Undo the last change
Find the last merged pull request and open a new pull request that reverts it. Explain to Mike what it undoes.

## Writing style for site text

- Plain, warm, short sentences. Write for parishioners and older readers.
- Dates like "Friday, March 5, 2027". Times like "6:00 PM".
- No emoji. No ALL CAPS headings. Spell out "Knights of Columbus" on first mention.
- Respectful terms: "people with intellectual and developmental disabilities," not older terms.
