# Curate Health: on-site SEO remediation

This file briefs Claude Code on the codebase, the constraints, and the work. Read it fully before touching anything.

---

## Stack

| Layer        | Detail                                                  |
| ------------ | ------------------------------------------------------- |
| Frontend     | Next.js App Router                                      |
| Hosting      | Vercel                                                  |
| CMS          | Sanity, project `rwc5kyvy`, dataset `production`        |
| Media        | Sanity CDN for images, Mux for video                    |
| Booking      | Jane, external at `curatehealth.janeapp.com`            |
| Serving host | `https://www.curatehealth.ca` (apex 308-redirects here) |

Site is 51 URLs in the sitemap as of 2026-09-19. Health and wellness clinic with an attached cafe at 989 Eglinton Ave W, Suite 2, Toronto.

---

## Outstanding work, as of 2026-12-17

**This is the list.** Frank asked on 2026-11-02 for outstanding work to be kept
in one place. Update it in the same change that finishes or adds an item, and
take an item off when it is done, so the rest of this file stays the record and
this stays short. Anything settled (see "Settled, do not re-raise" in the memory
index) never appears here.

| # | Item | Whose | State |
| --- | --- | --- | --- |
| 4 | **Blog**: a topic plan from what Toronto actually searches, then one substantial post per practitioner. Each needs that practitioner's sign-off. **`/blog/curate-health-on-diet-and-exercise` is crawled and left out of Google's index**, 2024 copy at about 400 words, so the plan rewrites or replaces it rather than resubmitting it | Claude Code drafts, practitioners sign off | not started |
| 5 | **Photos**: Ariel Zohar's (1001x685, renders soft), Claire Kim's (a placeholder), and the compression stockings and foot orthotics cutouts (too small for a crisp share card) | Frank | to do |
| 6 | **Newsletter safety net**: create a Formspree form and set `NEWSLETTER_FALLBACK_ENDPOINT` in Vercel. Until then a refused signup reaches only the Vercel log | Frank | to do |
| 7 | **Vercel plan**: Hobby bars commercial use; Pro is his decision | Frank | open |
| 8 | **Google Business Profile**: the primary category; whether a second listing exists for 989 Eglinton, per the CH-025 place id note; whether the old Downtown listing at 777 Bay still shows as open; the cafe as its own listing; the name reading "Curate Health" | the agency, or Frank | unverified |
| 13 | **Service page openings**: who provides it, what a first visit involves and how long it takes, how to book, on chiropractic, physiotherapy, massage, naturopathy, acupuncture and psychotherapy, plus the steps of an orthotics fitting. **The OHIP line is the Curate Lifestyle program's only**; these pages need a benefits line Frank confirms | Claude Code drafts, each practitioner signs off | **deferred by Frank 2026-11-26**, "Leave service page revamp to later" |
| 14 | **Unsigned health claims** on those pages and in older meta descriptions, listed in the audit's content finding 4, for example "reducing the need for medication or surgery" and the cold plunge's "Reduce inflammation, boost recovery" | Claude Code drafts, practitioners sign off | deferred with 13 |
| 17 | **Listings and mentions**: Bing Webmaster Tools, Bing Places, Apple Business Connect, Yelp, Yellow Pages (none found), college and association finders, the B Corp directory profile, supplier locators such as Flowpresso's, all with the exact name, address and phone. **Then earned mentions**: local "best of" lists and neighbourhood press, BlogTO and the like for the cafe. AI answers to "best X near me" are assembled from exactly these, see "GEO, where it stands" below | Frank or the agency | to do |
| 18 | **Google API access for Claude Code**: Search Console with Full access and a free PageSpeed key, saved to `C:\Users\Chiro1\.config\claude-seo\`, so real queries and loading scores can be read. **Optional since 2026-12-17**: Frank's Google sign-in in the browser pane gives Claude Code Search Console through the screen, and the key would only save clicks | Frank | optional |
| 19 | **AI answer baseline**: ask ChatGPT, Perplexity and Google "best chiropractor in Midtown Toronto" and similar, and record whether Curate appears **and which sites each answer cites**: those citations are the list of places to be mentioned, item 17. Same questions monthly | Frank | to do |
| 20 | **Low**: `http://curatehealth.ca` takes two redirects (a Vercel domain setting) | Frank | low priority |
| 21 | **Curate Cafe**, from Owner.com's grader: **more Google reviews**, which only asking regulars changes, never for anything in return. **Everything else is done**: the listing's menu link opens `/cafe/menu` and its revised description is up, Frank confirmed on 2026-12-17; on the site, the cafe titles, the neighbourhood sentence and the newsletter contrast since #312, and the `/cafe` search description, his draft B, since 2026-11-26. See "Curate Cafe and the Owner.com grade" below | Frank | in progress |
| 22 | **Internal links to pages almost on page one**, from the reel Frank sent on 2026-12-10. From Search Console, the pages sitting at positions 4 to 20; then one link in the body copy of the strongest related page to each, worded as the page's own query. Every blog post from item 4 ships linked to its service and practitioner pages, and linked back from them. **No longer waits on 18**: Frank's Google sign-in in the browser pane, since 2026-12-17, lets Claude Code read the Performance report there; see "The internal links reel" below | Claude Code | can start |
| 25 | **The sitemap, read again**: Google last read `sitemap.xml` on 2025-03-05 and found 38 pages; it lists 56. Resubmitted 2026-12-17. Check in Search Console, Sitemaps, that Last read has moved and Discovered pages is 56; if it has not moved within a week, find out why Google stopped reading it. See "Search Console, read 2026-12-17" | Claude Code, in the browser pane | check from 2026-12-19 |

### Search Console, read 2026-12-17

Frank signed in to Google inside the browser pane, so Claude Code worked
through what was item 1 itself. **All of it is done; none of it needs doing
again:**

- **Indexing requested** for `/services/physiotherapy`, crawled on 2026-09-17
  and left out, and `/services/recovery-sanctuary/outdoor-yoga-therapy`, which
  Google did not know at all at the www address: the page it crawled in June
  was the old address without www. `/products/custom-foot-orthotics`, `/blog`
  and `/services/recovery-sanctuary/outdoor-pilates` were already indexed.
- **Both Validate fix items had already passed**: the `/services/mental-health`
  duplicate, and the Events "Missing field startDate", with the three classes
  valid. `validFrom` stays unset, per CH-107.
- **The sitemap had not been read since 2025-03-05.** Google found 38 pages
  then; it lists 56. It answers 200 to Googlebot and robots.txt names it, so it
  was resubmitted rather than changed, and item 25 checks that Google reads it.
  The likeliest reason two live pages showed "No referring sitemaps detected".
- **Crawled, currently not indexed, 17**: ten font files and two `/icon`
  addresses, which are not pages; three old addresses that now redirect;
  physiotherapy, above; and `/blog/curate-health-on-diet-and-exercise`, item 4.
- **Not found, 2**: an old build's font file and `/$`. Neither is a page.
- **The three old legal addresses are unknown to Google**, all six forms, with
  and without www, with no referring page and no sitemap. So they get no
  redirects; see "The survey dialog opened empty".
- **"Page with redirect" shows Validation failed.** Somebody pressed Validate
  on it; it fails because those addresses are redirects on purpose. Leave it.

**Search Console needs a wide window in the browser pane.** Below about 1900
pixels its URL inspection box is hidden; set the viewport to 1920x1080 and
reload. A burst of inspections earns "Something went wrong", which a retry a
minute later clears.

### The internal links reel. Checked 2026-12-10

Frank sent an Instagram reel (many.talks.biz, 2026-11-23): "Claude now ranks
you on Google by fixing your internal links", read from its caption. **Item
22 is what it adds; the rest is worth knowing so it is not re-litigated.**

- **Sound:** internal links matter, and John Mueller has said so. The study
  it cites is Zyppy's, 2022: 23 million internal links across 1,800 sites,
  pages with more links getting more Google traffic. **A correlation**: pages
  that already do well also attract links. Its stronger finding is **varied
  anchor wording**, which is why item 22 words each link as that page's own
  query rather than repeating one phrase.
- **The "about 40 links, then traffic drops" tip** is the same study's
  correlation. This site's menus and footer link every page from every page,
  which is not what it measured. Read it as "do not stuff body copy with
  links", never as a cap to engineer toward.
- **The "SEO connector" is a funnel** ("Comment BOOST and I'll send you the
  link"). Not needed: Search Console access, item 18, plus the claude-seo
  plugin already installed, does the same job. Windsor.ai, the one analytics
  connector in the session, holds only Instagram, checked 2026-12-10.
- **What applies here:** the site's link structure is complete, every page
  within three clicks since CH-010. What it lacks is links **in body copy**
  pointing at the pages that need a push, and Search Console's positions are
  what choose those pages. Rich text links render everywhere, so an editor can
  add one in the Studio.

### GEO, where it stands. 2026-12-10

Frank asked what else GEO needs. **Checked on production the same day:**
robots.txt blocks only /studio, /login and /api, and GPTBot, OAI-SearchBot,
ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Perplexity-User,
bingbot, Googlebot, Applebot, CCBot and meta-externalagent each get a 200 on a
service page. That tests the user agent only; a firewall rule checking
crawler IPs would not show.

**Done on the site:** llms.txt lists every page; every word is readable
without a click; markup on every page type; Bing, which ChatGPT search and
Copilot answer from, is told on every publish; the neighbourhoods are in
visible text on /contact and /cafe.

**What moves it from here is mostly off the site.** Ahrefs' study of 75,000
brands, May 2025, found mentions of a brand across the web tracked AI Overview
visibility more closely than any link measure, and its December 2025
follow-up found the same for ChatGPT and AI Mode. A correlation, but it is the
strongest one anyone has published, and "best X near me" answers are built
from listings, reviews and roundups. So: items 17 and 21 for mentions and
reviews, and 19 to measure. **On the site**, the lever left is content that
answers the questions people ask: the blog, item 4, and the service page
openings, item 13, deferred by Frank.

**No practitioner's LinkedIn or other personal profile goes on the site, not
even in the markup's `sameAs`. Frank, 2026-12-17: "that's a bad idea".** It was
item 23, proposed so search engines tie each person to Curate. Closed; do not
raise it again.

**Not worth doing:** FAQPage markup, CH-101; treating llms.txt as a lever,
since Google ignores it and it stays only because it costs nothing; and any
"3.2x" style figure without a primary source.

### Complimentary consults and product assessments. Built 2026-11-26

Frank, 2026-11-02: "I want to add a cta of booking a complimentary consult
with one of our practitioners. Everyone offers this, except for RMT and MD."
And 2026-11-26: "let's do free consult button and assessment links to
compression stocking, knee brace, custom orthotics, TENS unit but if you
don't see jane links to the specific product, then link it to chiropractic
initial assessment as Dr. Nhan is the one to assess and dispense. Otherwise,
supplements go to Dr. Gabriele for initial assessment".

**"Book a Complimentary Consult" appears on:**

| Page | Whose | Jane |
| --- | --- | --- |
| Chiropractic Care, and the five products but supplements | Dr. Nhan | `#/staff_member/1/treatment/50` |
| Naturopathy, and supplements | Dr. Gabriele | `#/staff_member/7/treatment/45` |
| Physiotherapy | Ariel Zohar | `#/staff_member/17/treatment/123` |
| Psychotherapy, hidden while she is switched off | Safa Karoumi | `#/staff_member/3/treatment/18` |
| Each of those four practitioners' own pages | their own | as above |

**The product pages book the assessment first:**

| Product | Main button | Jane |
| --- | --- | --- |
| Compression stockings | Book an Assessment and Fitting | `#/staff_member/1/treatment/36`, 60 minutes |
| Custom foot orthotics, knee braces, TENS | Book an Initial Assessment | `#/staff_member/1/treatment/1`, Chiropractic Initial Assessment, 60 minutes |
| Supplements | Book an Initial Assessment | `#/staff_member/7/treatment/46`, Initial Naturopathic Session (in person), 75 minutes |

**Safa stays switched off for now. Frank, 2026-11-26: "Leave safa off website
for now, don't worry about it."** So the psychotherapy page, her Jane bookings
and the Google removal stay as they are, and item 15 is off the list. **Do not
raise it again unless he does.** Her consult is stored so it appears on its
own the day she is switched back on, with the Search Console steps under
CH-104.

Jane has an appointment of its own for compression stockings only. 68 is the
free pick-up for orthotics already made and 35 is recasting for existing
patients, so neither is a first booking.

**The consult stays on the product pages as the second button. Frank,
2026-12-03: "keep both".** It began as a reading of "free consult button and
assessment links": the consult was the only button on all five until this
change, so keeping it beside the assessment means nobody loses the free
option. Emptying Complimentary Consult on a product takes it off that page.
Reorder (37) and Recasting (35), proposed as further buttons on 2026-11-15,
were overtaken by this instruction and not built.

**The link lives on the practitioner's record**, `consultUrl`, because it is
that person's offering, so switching them off takes it off every page at once.
A treatment or product names whose consult it offers with
`consultPractitioner`, "Complimentary Consult" in the Studio. **A consult is
discipline-specific**: Dr. Nhan's is a chiropractic one, so a service page
offers it only where it fits, and acupuncture, with three providers and no
acupuncture consult, offers none. `lib/consult.ts` holds the one rule and the
label, which is in code like "Book a Private Session".

**Outlined, so the paid booking stays the first choice**, on every page: white
on the sage call to action of a treatment, dark green on white on a product
and on a practitioner's own page, where it sits under "Book with" them.
**Not in the header**, which keeps one Book Now: a free consult needs a
practitioner chosen first. The optional "Not sure where to start?" band on
/services and the team page was not built.

All are janeapp.com links, so CH-113's `book_now` counts them; GA4 tells a
consult from a booking only by the link's own address.

`scripts/apply-consult-links-and-business-name.js`, transaction
`Yh5c54RD7pre98n8rYG5Ih`, after
`sanity-backup-2026-11-26-before-consult-links-and-business-name-documents.tar.gz`.
The product links and labels went live with the write; the consult buttons
need the code. **Until it deploys, the Studio shows "Unknown field" on the new
fields. Do not press Remove field**: it deletes the link.

#### Reading which appointment a Jane link opens

Worth the heading, because three wrong methods came first. **Changing only the
part after `#` does not reload Jane**, so a page read after it describes the
previous link; put `?v=1` before the `#` to force a fresh load. **The "Offered
by" panels hidden in the page list every appointment Jane sells** and prove
nothing about the link. **The appointment the link selects is the one element
carrying `aria-expanded="true"`.** All seven links above were read that way on
2026-11-26.

### The survey dialog opened empty. Fixed 2026-12-10

**"Take The Survey", in the band that closes every page, opened an empty
dark green box from 2026-09-12 to 2026-12-10.** The dialog frames the Youform
survey, and CH-012's security policy had no `frame-src` entry for
`app.youform.com`, so the browser blocked it and said so only in the console.
`YOUFORM` in `lib/security-headers.mjs` is the fix, which shipped in #325.

**Why the inventory missed it, which is the lesson.** The CH-012 allowlist was
read off rendered HTML and what runs in the browser on load, and the iframe is
in neither: Radix renders a dialog's content only once it opens. **Anything
shown behind a click has to be clicked to be found**, and the audit reads
headers, so it never could.

**The survey is Frank's, in Youform, and it is current**: 33 blocks that ask
what brings someone in, name the practitioners for each answer and mention the
Curate Lifestyle Program, then ask for a name and phone number for a
complimentary consult. It was read off the form's own definition rather than
by clicking through, and **nobody here has gone past the first screen of it**:
reaching the thank-you screen means sending Frank's team a fake lead. So two
things are unverified, the six second redirect to /contact the thank-you
screen is set to do, and whether it lands inside the dialog.

**It collects health information.** A name, a phone number and the conditions
someone chooses, held by Youform. That had stopped with the dialog in
September and resumes with this fix.

**Its privacy link went to /privacy, a 404.** The legal pages moved under
`/legal` on 2025-01-05 without redirects. **The survey links straight to
`/legal/privacy-and-cookies` since 2026-12-17**, below, **and the old
addresses get no redirects.** 301s were drafted, and Frank asked why
addresses nothing used needed fixing, which was the right question: Search
Console on 2026-12-17 reports `/privacy`, `/terms-of-use` and `/accessibility`,
with and without www, as unknown to Google, with no referring page and no
sitemap. The survey was their one known user. Add a redirect only if one of
them turns up in Search Console's Not found list.

#### The survey's text, edited and published 2026-12-17

Frank's go the same day. Every change, so any of them can be put back:

- the privacy line reads "our Privacy and Cookies Policy", those words the
  link, where it printed the old address twice after a spaced hyphen;
- "Pilaties" and "Yoga Thearpy" corrected, the second "yoga" under
  Flexibility and Balance gone, and "Physiotherapist" capitalised under
  Longevity as it is everywhere else;
- the eleven results that offer the Curate Lifestyle Program say "partially
  covered by OHIP and most benefit programs (referral required)", where they
  said "partially OHIP-covered", and the program's name links to
  `/our-programs#curate-lifestyle`;
- the six that name Master Health Blueprint link it to
  `/our-programs#master-health-blueprint`;
- the metabolic result, which follows the choice "Diabetes/metabolic disease
  management", no longer promises to "stabilize blood sugar and improve
  metabolic function". It uses the line the other ten use, "our team works
  together to help you achieve your goals", until Dr. Leong signs off a
  stronger one;
- the thank-you screen lost its two exclamation marks.

**"i.e." stays in the autoimmune choice**, Frank's call: "i.e.=e.g.".

**The Curate Lifestyle page said "Covered by OHIP and most health benefit
programs"**, dropping "partially", in `service-lifestyle.tsx`. It carries the
house line since the same day, his go with the survey's.

**Three readings of this survey were wrong, and all three the same way.**
Master Health Blueprint has no page of its own but a section on /our-programs,
`#master-health-blueprint`, and Frank pointed it out: it "does have a page".
The "Mental Health and Emotional Wellness" label is a leftover in the form's
data that visitors never see: a choice block shows its `question`, which reads
"What aspects of wellness are you looking to improve?". And the "Create your
own Youform" button proposed for removal was never on screen: the thank-you
screen is set to Redirect, so it shows "Redirecting, please wait..." and opens
/contact after six seconds, and the form's own Youform badge was already
hidden. **Read what a block displays before calling its text a defect.**

**How it was edited, for next time.** The builder keeps the form in a Pinia
store called `form`, and `updateBlockProperty(blockId, field, value)` is the
call its own text editor makes; the `sync` store saves the draft within two
seconds. `GET /api/forms/jsx4s1rb`, signed in, returns `fields`, what is live,
beside `draft_fields`, so the two can be compared before an edit and after:
on the day they differed only in the fifteen screens meant to change, and in an
empty `video` field the builder adds to the first screen on opening. "Publish
form" makes the draft live. The live definition is `window.youForm.formBlocks`
in the page at `app.youform.com/forms/jsx4s1rb`, which needs no sign-in, so a
copy taken with curl is the backup and the check.

### Small page facts, item 16. Done 2026-12-03

Three pages answered most questions and left out the next one. Frank's go,
2026-12-03.

- **/classes gives the address**, at the top of the practical notes, linked to
  the Google listing. It is read from `siteSettings`, the one address since
  CH-025, and the class Events already named the clinic as their location, so
  the page now says what its markup said.
- **/cafe/menu ends on the cafe's hours, address and phone**, the same
  `CafeHours` block as /cafe so the two cannot disagree. **On the olive green
  with black text, Frank's call on 2026-12-10**: "the same green used in the
  newsletter banner". It shipped on platinum and ran straight into the survey
  block, which is platinum too and closes every page, then spent a week on the
  dark green because "olive" was misread, below. **Without its neighbourhood
  sentence**: that sentence is main content on /cafe, the page the cafe's
  Google listing opens, and a third copy starts to read as places repeated
  for search. `catchment={false}` turns it off; /cafe keeps it.

  **Black, because it is the text colour that reads on that green.** It went
  up with white, the newsletter band's pairing, at 3.4 to 1, under the 4.5
  that 16px hours and an address need. Frank, told the numbers: "let's do
  dark green or even black". Dark green is 3.9, still under; black is 6.2.
  The home page's cafe section is black too. The newsletter band itself
  keeps white, which passes there only because its one line of text is a
  24px heading, per the Owner.com note below.

  **Frank's colour words, corrected 2026-12-10**: "olive" is `secondary`, the
  green of the newsletter band and of the section menus, which this file calls
  sage. "Dark green" is `primary`, and "light green" is `platinum`. The first
  reading put olive on `primary`, the dark green, and shipped it, so he had to
  ask twice. **When a colour word is not a theme token, find an element on the
  site that already wears it**, as he did by naming the newsletter band, and
  read the token off that.
- **Dr. Leong's canonical line is on his own page**, under his credentials, in
  `distinction`, a new field on the practitioner record that only he fills.
  His bio, which is out of scope, is untouched.
  `scripts/apply-leong-distinction.js`, transaction `7RITl7nAcqp9VvmJIR4hqI`,
  after `sanity-backup-2026-12-03-before-leong-distinction-documents.tar.gz`.
  **Until this deploys, the Studio shows "Unknown field" on his record. Do not
  press Remove field.**

**The same line had a stray space on the Curate Lifestyle page**, live as
"Lifestyle Medicine Doctor , reversing". The comma began its own line in the
JSX, and JSX turns a line break between words into a space. It sits on the
word's line now. Worth knowing for any hardcoded copy: a line that starts with
punctuation renders a space in front of it.

The fax line and Saturday, the other two parts of item 16, were settled on
2026-11-26.

### Dr. Leong's referral button opens the form. 2026-12-03

**"Curate Lifestyle Referral Form" on his page went to the top of the Curate
Lifestyle page**, not the form. Frank caught it. His record's Booking Button
Destination was right, the referral form, but the page mapped that choice to
`/our-programs/curate-lifestyle#referral`, an anchor the page does not have.

**It is the file now**: the query reads `referral_form_pdf` off the Curate
Lifestyle document and the page builds the link with `getAssetDownloadUrl`,
the same helper and the same address that page's own referral link uses, so a
physician saves it under its real name. **Replacing the form on the Curate
Lifestyle page moves this button with it**, which is what the field's
description always promised and the code never did. The page address stays
only as the fallback for a Curate Lifestyle page with no form on it.

**Live since #320, 2026-12-10**: the button's address on production is
Frank's URL exactly.

**The form is V8 since 2026-12-29.** Three documents each hold their own
reference to the PDF, Curate Lifestyle, the Curate Lifestyle Program and Our
Programs, so replacing it in the Studio means all three.
`scripts/swap-referral-form.js` moves them together, transaction
`iC7XMlXWJMi57ja4sNkfbN`, after
`sanity-backup-2026-12-29-before-referral-form-v8-documents-raw.tar.gz`. Use the
`-raw` file to undo it: the plain `--no-assets` export leaves out which PDF each
page points to. Dr. Leong's page is purged with the Curate Lifestyle document
now; before, it kept the old form until the hour's cache ran out.

**Swapped again on 2026-12-31**, still named V8: the only change is "PCOS" to
"PMOS/PCOS (Polyendocrine Metabolic Ovarian Syndrome)". Transaction
`BH43xmNyEzV8o94IH5ztk6`, after
`sanity-backup-2026-12-31-before-referral-form-update-documents-raw.tar.gz`.
The script takes any new PDF now, with `--file` and `--sha256`.

### Doctors are "Dr. Leong", and Dr. Leong runs Curate Lifestyle. 2026-12-10

**A practitioner page calls a doctor "Dr. Surname", never the first name.**
Frank: "change his 'Services Eric offers' to 'Services Dr. Leong offers',
make sure to do that for all Doctors." `callName` in the practitioner page
does it, for the Services heading and for the Book button, so one page does
not call the same person two things: "Book with Dr. Nhan", "Services Dr.
Gabriele offers". Everyone else keeps the first name. `audit-practitioners.js`
looks for the button by the same rule.

**His own page offers the Curate Lifestyle program, and Nutritional
Counselling's page still lists him.** Frank, the same day, in two messages.
The first, "Change Dr. Leong's offering to Curate Lifestyle Program page,
instead of Nutritional Counselling", was read as taking him off the
treatment, and transaction `j1iLHZc8TpZPCoFkzcPBBg` did that. His
correction: "You can keep Dr. Leong's profile on nutritional counseling page.
However, under his profile in offerings, make sure to have it [Curate]
Lifestyle program instead of nutritional counseling." **"Instead of" was about
his page, not the relationship.** Transaction `qTYE3zQ9yE3ORtFAb5nIQr`, after
`sanity-backup-2026-12-10-before-leong-nutrition-restore-documents.tar.gz`,
put him back where he was, between Dr. Gabriele and Dr. Nhan, with his
original key, and set the one exception below.

**`hiddenServices`, "Left Off Their Page" on the practitioner record**, lists
services that name the person, so they stay on that service's page, but that
their own page leaves out. Dr. Leong's holds Nutritional Counselling and
nobody else's holds anything. It is the one break in "derived, not stored",
and deliberately an exclusion rather than a list to type out: everyone's page
still follows the services automatically. **The query needs the `coalesce`**:
with the field empty, `_id in null` is null rather than false, and the filter
would drop every service from every page.

**The Curate Lifestyle card comes from the program document**: he is on the
Practitioners list of the Curate Lifestyle **program document**, "Shared |
Programs" in the Studio, written in `j1iLHZc8TpZPCoFkzcPBBg`.
`apply-leong-program-and-classes-note.js` no longer carries its Nutritional
Counselling removal, so a re-run cannot take him off again; the restore is
`apply-leong-keep-nutrition.js`.

**That document was CH-104 groundwork that nothing read**, and its
Practitioners field says "Who delivers this program", which is exactly this,
so no schema change was needed. The practitioner query now asks which
programs list them, the same direction as treatments, and the page shows each
as a card under the Services heading, titled as the program's page is and
named "Our Programs" where a treatment names its category. **A program is
shown only when its page exists**: `/our-programs/{slug}`, and the only page
there a program has is the Curate Lifestyle one, rendered from the
`serviceLifestyle` document of the same slug, so `pageLive` checks for that
document. Essential Series and Master Health Blueprint have documents and no
page of their own, only a section each on /our-programs, such as
`#master-health-blueprint`, so adding a practitioner to either shows nothing
rather than a link to a 404.

**`provides` reads the practitioners list, not `references()`.** A treatment
also points at a practitioner through `consultPractitioner`, since #314, and
`references()` counts that as providing it. The two gave the same answer on
the day, checked for all eight practitioners, so nothing moved.

### One business name, and the llms.txt opening. 2026-11-26

**"Curate Health", as Google and Jane have it**, in `siteSettings.brandName`
and `contactPage.branchName`, Frank's yes on 2026-11-26. "Curate Health -
Midtown" was a leftover from the Downtown location. It shows in the footer's
copyright line, the header logo's alt text, the heading of llms.txt and of the
address block on /contact, and the WebSite, Organization and clinic names in
the schema graph. Nothing else in the dataset carried the old name.

**The llms.txt line under "What Curate Health Offers"** read "Curate Health
provides Toronto-based healthcare, chiropractic care, rehabilitation, wellness
services, lifestyle programming, and cafe/recovery offerings." That describes a
clinic, which Curate Health is not, and folds the cafe and the Recovery
Sanctuary into "cafe/recovery". **It is Frank's own wording, approved
2026-12-03:** "Curate Health is a health and wellness space in Midtown
Toronto, home to an interdisciplinary clinic, Curate Cafe, and an outdoor
Recovery Sanctuary for our classes and recovery sessions." It names three
things, which the content rules otherwise avoid; he rewrote a two-sentence
draft that did not, so the three are his choice, as with the B Corp sentence
under CH-119. The fallback, used only when the site's default description is
empty, no longer says clinic either.

### /contact shows all seven days. 2026-11-26

It listed only the days in `daysOpen`, so Saturday did not appear at all and a
visitor could not tell closed from unknown. Frank confirmed the clinic is
closed on Saturdays. `lib/business-hours.ts` now holds the one rule for both
tables that show hours, /contact and the Visit the cafe block on /cafe, which
already listed all seven; the cafe block renders exactly as before.

### The 2026-11-07 audit

Frank asked for the process in an SEO guide to be followed "unless we already
did it". The claude-seo audit ran with seven of its eight specialists; the
speed one returned nothing, so speed was measured by hand. Three of its
recommendations were wrong and are recorded so they are not acted on later:

- **"Add the OHIP line to every service page."** The line "partially covered
  by OHIP and most benefit programs" appears in the dataset only on the Curate
  Lifestyle program, which is physician-led. Chiropractic, physiotherapy,
  massage, naturopathy and psychotherapy are not OHIP services for most
  people, so on those pages it would be false.
- **"Remove the fax line, it repeats the phone number."** It is deliberate
  code in `app/contact/page.tsx`, "(Same as Phone)", not stale data. Whether
  faxes actually arrive on that number is Frank's to say. **He confirmed on
  2026-11-26 that they do, so the line stays.**
- **"Add a team section to llms.txt."** It has had one since CH-032.

The guide's "free AI readiness score" from Rankscale no longer exists without
a paid plan, and its "FAQ block" is CH-101, settled.

**The speed finding was real, and the cause was not draftMode().** Every
dynamic route answered `Cache-Control: private, no-cache, no-store` and MISSed
on every request, 170 to 250 ms, while the hubs answered from the cache in
about 70 ms. The hubs call `sanityFetch`, which reads `draftMode()`, and are
cached anyway, so that is not what stops caching. A dynamic segment with no
`generateStaticParams` is rendered at request time; an empty list fixes it
without fetching anything at build, which is the trap the CH-104 note
describes. Six routes carry it, each with a comment.

**Verified on a local build, 2026-11-12.** The six routes build as `●` where
they were `ƒ`. Each page renders once, `MISS`, then answers `HIT` in 6 to 20
ms where it took 170 to 650, with `s-maxage=3600`. Unknown slugs still 404,
Safa's switched-off page still 404s, and the legacy redirects still 301. All
13 checks and the security headers pass, and against a production baseline
the 56 changed pages differ in their structured data only: no title,
description, heading, word, image or link moved.

**Two consequences worth knowing.** A 404 is cached for the hour like any
other page, so every distinct junk address a scanner tries under these
segments now costs one ISR write rather than one function call; bounded, and
cheap at this size. And a page now stays as published until the webhook
purges it or the hour passes, the same as the hubs always have, so a publish
that does not show is the webhook to look at, not the page. The signed purge
was not re-tested locally because `SANITY_REVALIDATE_SECRET` is not in
`.env.local`; confirm it on production with the next publish. **Confirmed
2026-11-26**: a data write purged the cached `/products/compression-stockings`,
`/cafe` and llms.txt within 20 seconds, each going HIT, then REVALIDATED with
the new value, then HIT again.

**Live since #311, 2026-11-12**: production answers `/services/physiotherapy`
with `public, max-age=0, must-revalidate`, `MISS` and then `HIT`, where it
answered `private, no-store` on every request. All 56 sitemap pages went to
IndexNow the same day, answered 200.

### Curate Cafe and the Owner.com grade. 2026-11-12

Frank ran Owner.com's restaurant grader on the cafe: 52 of 100, "11th"
locally, "$240 in lost sales every month". **Owner sells restaurant websites
and online ordering, and the grader is its sales funnel**: the dollar figure
is its own estimate rather than a measurement, and several checks assume the
cafe takes orders online.

**It graded the wrong page.** The cafe's Google listing links to
`https://www.curatehealth.ca/cafe`, read off the listing on 2026-11-12, but
the grader cut that back to the domain and read the homepage: every title,
headline and description it quotes is the homepage's. `/cafe` already has what
its four "critical" items ask for: an h1 and a title naming the cafe and
Midtown Toronto, a 147 character description naming Curate Cafe, and the
hours, address and phone. **The homepage stays as it is**; its title and
description are Frank's decisions from 2026-10-31.

**What was real:** 32 Google reviews at 5.0, fewer than the listings that
outrank it, which only asking regulars changes; no "Curate Cafe", the
listing's own name, in the cafe pages' titles; no neighbourhood but Midtown
Toronto named on `/cafe`; and the newsletter band on every page, white on sage
at 3.4 to 1 where normal text needs 4.5.

**What does not apply:** the online ordering checks, unless Frank wants online
ordering; an FAQ section, which is CH-101; and quoting customer reviews on the
site, which is his call given the college testimonial question under CH-008.
The Facebook and MapQuest "no listing" items are minor: the cafe has no
Facebook page of its own, and MapQuest takes its listings from data
aggregators. **The listing shows "York, ON"**, Google's own label for the old
City of York; not a site defect.

**Two of its Google items were wrong, and were passed on unchecked.** The
listing already has a description, which the grader itself ticked, and Frank
confirmed on 2026-11-12 that dine-in and takeout are set; the grader marked
service options missing, most likely because the public view it reads does
not show them. Check a grader's claim against the listing before repeating it.

**Frank's decisions, 2026-11-12.** Yes to "Curate Cafe" in the cafe titles, so
`/cafe` and `/cafe/menu` end "| Curate Cafe" through the new `titleBrand`
option on `buildPageMetadata`. Yes to the neighbourhood sentence on `/cafe`,
which is the `/contact` catchment line word for word, in the Visit the cafe
block. The newsletter contrast is fixed **on the brand palette only**, his
condition: the band keeps its sage, the heading is 24px at every width so
white on sage passes as large text, and the field and button take white and
the dark green. The search description should be "more elaborated and maxed
out on the letter count"; two drafts at 152 and 154 characters went to him,
both naming only drinks the menu prints. **He chose the second on 2026-11-26**,
153 characters, live in transaction `Yh5c54RD7pre98n8rYG5Ih`: "Curate Cafe in
Midtown Toronto, where food is medicine: ceremonial matcha and 12-hour cold
brew, with organic dishes free of refined sugar and seed oils." The menu prints
"Iced Cold Brew"; the twelve hours are the cafe's own Yama tower.

---

## Working rules

**Branch and preview, never push to production directly.** One branch per ticket group. Vercel preview deploy for every branch. Frank reviews the preview before merge.

**Every page ships complete for search and AI answers. Hard rule, set by Frank on 2026-09-18.** A page without all of the following is unfinished, not merely unoptimised, and does not go to Frank for review. It applies to every new route, every new document type that produces pages, and every page added through the Studio.

- A unique title, 60 characters or fewer including "| Curate Health", that agrees with the page's one H1, and a unique meta description of 155 characters or fewer. Both editable in the Studio through an `seo` field, with fallbacks in code, and set through `buildPageMetadata` with the page's own canonical path.
- A share card: an `og:image` at 1200x630 that loads, with the title, description, `og:type` and site name. Default the image to a photo the page already shows, so nobody has to remember to pick one.
- **The share title and the share description filled in the Studio, not left to the code fallback. Frank, 2026-10-26.** Both are `Rule.required().error()` on `sanity/schemas/socialMeta.ts` and neither has anything better than a generic fallback, so write them when the page is built. **The two share IMAGES are deliberately optional**, amended by Frank on 2026-10-28: left empty, the page shares a photograph it already shows, which is how a derived card keeps following what it derives from. Do not fill one in just to tidy the Studio. `node scripts/audit-seo-fields.js` is the check, and it reads the dataset because a rendered page with an empty field looks perfectly correct.
- **A fallback share image on the route, passed to `buildPageMetadata`. Frank's rule, 2026-10-28, and TypeScript enforces it.** `image` is required on any page that is indexed, so a new page cannot be added without stating what it shares when the Studio field is empty. Pass a photograph the page itself shows; `SITE_SHARE_IMAGE` only where the page genuinely has none. `node scripts/audit-share-cards.js` proves the rendered result and `scripts/test-share-fallback.ts` proves the chain.
- Structured data for what the page is, such as Person, BlogPosting, Product or Service, agreeing with what the page shows. Below a hub, a breadcrumb trail with its markup.
- Listed in the sitemap, and in llms.txt with a one-line description. Taken out of both when the page is switched off.
- Linked from a hub or the navigation, within three clicks of the homepage.
- Text a crawler can read: in the HTML, not closed inside accordions or loaded only in the browser. Alt text on every image and `sizes` on every `next/image`.
- For a new document type: a line in `pathsForDocument` in `lib/indexnow.ts`, so publishing it tells Bing, and a place in `INDEX_DOCS_QUERY` in both `app/api/search/route.ts` and `app/search/page.tsx`, so the site's own search finds it.
- The content rules below.

Acceptance is `node scripts/audit-seo-complete.js http://localhost:3000` passing against a local build that includes the page. State in the pull request that it passed. When a check fails on something already known and accepted, say so there rather than leaving it unexplained.

**Every push is a stored deployment.** Vercel builds a full copy of the site for each push to a pull request branch and for each merge to main, and keeps it for up to 30 days. On 2026-09-15 the team hit 100% of the 10 GB of Deployment Storage the free Hobby plan includes: 158 copies held, 116 of them from the previous seven days, nearly all from this project's own pull requests. Push a branch once, when it is ready for Frank, rather than after every fix, and batch tier 1 changes instead of merging each on its own. `npx vercel list curate-health` shows what is held. Deleting deployments and changing the retention policy are Frank's to do in the dashboard.

**The Hobby plan does not cover this site.** Vercel restricts Hobby to non-commercial personal use, and a clinic site that advertises its services is commercial use by Vercel's own definition. Frank was told on 2026-09-15. Moving to Pro is his decision; until he makes it, assume the 10 GB ceiling still applies.

**Everything in `public/` ships inside every deployment, used or not.** Thirteen photos, 34 MB, had not been used since 2024 and were removed on 2026-09-15: no reference in the source, none in the rendered pages or the script and style bundles they load, none in the dataset. The files left in that folder are live. Several are imported by components or by `app/globals.css`, and an imported file is served under a hashed name, so searching rendered HTML for its original filename finds nothing. Search the source before calling a `public/` file unused.

**Claude Code may merge, in two tiers. Changed 2026-09-08, replacing "Frank merges everything".**

Tier 1, merge once the checks are green, no need to ask: changes that cannot alter what a visitor sees. Scripts, audits, tooling, tests, comments, and this file. If in doubt about which tier something is in, it is tier 2.

Tier 2, show Frank and wait for an explicit yes, then merge: anything touching pages, URLs, redirects, content, schema, navigation or metadata. Frank still reads the diff. Claude Code does the clicking once he says go. His approval is per pull request, and does not carry to the next one.

The human read of the change is the point, not who presses the button. That is why tier 2 exists and why it is the default for anything ambiguous.

**Branch protection does not enforce the tier rule.** Read 2026-09-12 from the API, and it has changed since the last time this file described it, so read it again rather than trusting this paragraph: `enforce_admins` is on, force pushes and deletions are blocked, and a pull request is now required, which is new. A direct `git push` to `main` is rejected with GH006. What has not changed is the part that matters: `required_approving_review_count` is **0** and `required_status_checks` is **null**, so a pull request can be opened and merged by the same person in one move, with a red build. GitHub will not catch a tier 2 merge that skipped Frank, and it will not catch a failing check either. The rule above is still the only thing standing in the way.

Worth remembering why the caution is here. The worst incident on this project was a Sanity slug rename applied straight to the shared production dataset, which took a live indexed URL to 404 for two weeks while the matching redirect sat unmerged. It happened on the content side, which has no review step at all. Frank caught it, Claude Code did not.

**Back up Sanity before any mutation.** Export with `sanity dataset export production <file>.tar.gz` and keep the file outside the repository. Exports are large, 1.43 GB for the current one, so they never belong in git.

**Backups live outside the repo, so stop looking for one in the working tree.** They sit in Frank's Documents folder with a cloud copy. Nothing matching `backup-*` will ever appear beside the source, and its absence is not evidence that no backup was taken. Ask rather than warn.

The current restore point is `sanity-backup-2026-09-12-before-dead-content-deletion.tar.gz`, 1.55 GB, 113 documents and 570 assets, taken immediately before CH-116. It is the only export that contains the 29 documents that ticket deleted. `sanity-backup-2026-08-17.tar.gz` is the restore point for CH-020, CH-021 and the CH-025 second-location retirement, and nothing later.

Take a fresh export before the next destructive ticket and name it in the ticket, rather than assuming an existing file still covers you. `scripts/delete-dead-content.js` enforces this: it refuses to write unless the file named by `--backup` is newer than the most recent change in the dataset.

**Verify by fetching the rendered page, not by reading source.** Several defects here are invisible in source and only appear in output. Every ticket has an acceptance check written as a command. Run it.

**Ask before inventing content.** Where a ticket needs copy that doesn't exist, draft it and stop. Frank approves before it goes into Sanity. Do not publish health claims without practitioner sign-off.

**Work in the order given.** P0 items are blocking others.

---

## Windows environment note

Frank runs Windows with Git for Windows installed, so you have Git Bash available for the Bash tool.

Two assumptions in the acceptance scripts below do not hold on this machine:

- `python3` resolves to the Microsoft Store stub, which prints an install prompt and exits 9009 instead of running. Python 3.12.10 is installed and runs as `py -3` or `python`. Use Node for verification checks anyway, since it removes the interpreter question and the project already depends on it. Counting Format-category characters in Node: `[...s].filter(c => /\p{Cf}/u.test(c)).length`
- In PowerShell, `curl` is an alias for `Invoke-WebRequest` and rejects curl's flags. Either run verification from Git Bash, where `curl` is the real binary, or use Node's built-in `fetch`.

- **Git Bash rewrites any argument that starts with a slash into a Windows
  path.** MSYS path conversion turns `/contact` into
  `C:/Program Files/Git/contact` before node ever sees it. This bites
  `scripts/indexnow-submit.js`, whose documented usage is
  `node scripts/indexnow-submit.js --apply /blog /contact`: the paths are
  mangled, the script's `startsWith("/")` filter matches none of them, and it
  **silently falls back to submitting the entire sitemap** rather than failing.
  Found 2026-10-11 while submitting the moved Curate Lifestyle addresses.
  Prefix the command with `MSYS_NO_PATHCONV=1`, or run it from PowerShell.
  Any script taking a path as an argument has the same problem.

Default to Node for every verification script in this file. It removes a dependency and behaves identically from either shell. When you rewrite one, show Frank the Node version and what it checks, since he will be running these himself between sessions.

---

## Content rules, non-negotiable

These apply to every word written into the site, schema, meta tags, or alt text.

- No em dashes or en dashes as punctuation. Use commas, colons, semicolons, or full stops. Compound hyphens like "evidence-based" are fine
- No exclamation marks
- No emojis
- No tricolons or rule-of-three lists
- No fabricated statistics, study citations, or quotes
- **Banned words: "harness the power of". That is the whole list.** Frank cleared
  the rest on 2026-10-11 after reading how they were actually used:
  **transformative, elevate, unlock, seamless, complimentary and "dive in" are
  fine.** Older copies of this file banned all seven. Do not reintroduce any of
  them, in this file or in `scripts/lib/content-rules.js`, and do not report
  their presence in existing copy as a defect
- **Em and en dashes are the hard ban**, reaffirmed by Frank on 2026-10-11 in
  the same breath as relaxing the words. They are 47 of the remaining breaks
- **"journey" is fine, in any form, including "holistic wellness journey". Cleared by Frank on 2026-09-10 and widened to the full phrase on 2026-09-12.** It is not a banned word, it is not a banned phrase, and it should not be reported as one. Older copies of this file banned the bare word, then banned the phrase while allowing the word; both are superseded. Do not reintroduce either restriction, and do not add "journey" back to the banned array in any script
- "complimentary" is allowed as of 2026-10-11 and the audits no longer flag it.
  The older guidance was to use "included" or "bonus" for anything Curate
  offers, on the reasoning that calling part of a paid tier free is a claim
  rather than a word choice. That was put to Frank and he cleared the word
  anyway, so it stands cleared. **The word is nonetheless gone from the site**,
  because he then asked for it out of the Flowpresso lines on /our-programs on
  the same day, and it was redundant in all three places it appeared. Allowed,
  and currently unused
- OHIP framing is exactly: "partially covered by OHIP and most benefit programs"
- The outdoor space is always "Recovery Sanctuary." Never "outdoor terrace" or any variant
- **No update stamp on any page, ever. Frank's rule, 2026-10-13.** No "Last
  reviewed", "Last updated" or "Last modified" line, anywhere, whatever the
  date comes from. `audit-content-rules.js` fails on all three wordings, and
  `audit-blog.js` fails a post that renders one. The component that drew it is
  deleted, so putting it back means writing a new one. **`dateModified` stays in
  the `BlogPosting` markup**, which is not a contradiction: Google reads it on
  Article and BlogPosting without expecting it rendered, unlike
  `BreadcrumbList`, which it checks against the trail a reader can see
- Neighbourhood descriptor is "Midtown Toronto"
- **The house spelling is "cafe", never "café".** No accent, anywhere: the site, the Studio, marketing, design, anything Curate produces. Frank ruled on 2026-09-12. `node scripts/audit-cafe-accent.js` sweeps the dataset and exits 1 if an accented spelling is live
- **Canadian spelling throughout. A hard rule, and Frank asked on 2026-10-11
  that it hold even against his own later instruction.** If he approves copy
  carrying an American spelling, as he did for the cafe paragraph that day, fix
  the spelling and tell him, rather than treating the approval as an override.
  `scripts/audit-content-rules.js` checks it and `scripts/fix-canadian-spelling.js`
  sweeps the dataset. 23 spellings across 19 fields were corrected on 2026-10-11
- **Canadian English is not British English, and the check is deliberately
  short.** "program", "organize" and "analyze" are all correct here and are not
  flagged. "practice" and "license" split noun from verb in a way no regex can
  judge, so neither is flagged either. Widening the list to catch those would
  produce more wrong answers than it fixes

Tone: scientific and evidence-based, thoughtful, warm, understated. A trusted clinician sharing an observation, not a brand talking. No hype.

### These rules bind the claude-seo plugin

The `claude-seo` plugin is installed at user scope, so its 25 skills and 18 subagents are active here. Nothing in it overrides this file.

- Every rule above applies to plugin output: generated titles, meta descriptions, alt text, schema values, content briefs, and anything a `claude-seo:*` subagent drafts. Generic SEO copy reaches for the banned words by default, so review it before it lands in the repo or in Sanity
- Subagent prompts do not reliably carry this file. When spawning any `claude-seo:*` agent, restate the banned words and the dash rule in the prompt itself, along with any canonical string the task touches
- The `seo` skill appends a "Community Footer" advertising the author's skool.com community after major deliverables. Strip it. It is not Curate content and must not reach a client deliverable or a commit
- `/seo audit` spawns up to 15 subagents in parallel. Run it only when asked for by name. Prefer the narrow commands against a single URL, such as `/seo page` or `/seo schema`
- `aggregateRating` stays out per CH-008, whatever the local SEO skill recommends
- Practitioner credentials and the OHIP framing come from the tables above, never from what a plugin infers off the rendered page

**Curate Health is not a clinic. Hard rule, restated by Frank on 2026-10-12.**
It is a health and wellness space, and the clinic is one of the things inside
it, alongside the cafe, the Recovery Sanctuary and the programs. So it is
"Curate Health is home to an interdisciplinary clinic", never "Curate Health is
an interdisciplinary clinic", and never "we are one of the few clinics in
Toronto" where "spaces" or "places" is what is meant.

This is easy to get wrong in the name of concision. The /services lead Frank
wrote read "Curate Health is home to an interdisciplinary clinic in Midtown
Toronto", and it was edited to "Curate Health is an interdisciplinary clinic"
as a fix for circular phrasing. It was not circular, it was accurate, and the
edit collapsed the whole business into one of its parts. **Do not tighten this
sentence shape.**


### Canonical strings, use verbatim

- Brand descriptor: "A curated health and wellness destination."
- Tagline: "Health, curated for you."
- Dr. Leong: "Canada's only Lifestyle Medicine clinic with a triple-certified Gastroenterologist, Internal Medicine and Lifestyle Medicine Doctor."

### Practitioners

| Name               | Credentials                                                                                        |
| ------------------ | -------------------------------------------------------------------------------------------------- |
| Dr. Frank Nhan     | Doctor of Chiropractic, Acupuncture Provider, Strength and Conditioning Specialist, Yoga Teacher   |
| Safa Karoumi       | Registered Psychotherapist (Qualifying), MSc Communications                                        |
| Dr. David Gabriele | Doctor of Naturopathic Medicine, Registered Acupuncturist                                          |
| Dr. Eric Leong     | MD, FRCPC, Gastroenterologist, Hepatologist, Therapeutic Endoscopist, Lifestyle Medicine Physician |
| Andrew Huynh       | Registered Massage Therapist                                                                       |
| Ariel Zohar        | Registered Physiotherapist                                                                         |
| Claire             | Pilates instructor, 1-on-1 private sessions. Not currently on the team page                        |

### Out of scope, do not build

- A pricing page. Pricing lives in Jane behind the Book Now button
- Direct billing content. **Curate does no insurance submissions and no
  direct billing, confirmed by Frank on 2026-10-12.** Not a scope
  preference, a fact about the business, so copy saying otherwise is wrong
  rather than merely off topic. See the sweep below
- Standalone condition pages. Conditions will be covered in blog posts instead
- Practitioner bio copy. It already exists in Sanity, see CH-104

---

## Phase 1: P0

**Every ticket in this phase is done, verified against production on
2026-10-13**, and several had no Done marker for weeks, which made the backlog
look larger than it was. Check before working one of these.

| Ticket | Checked |
| --- | --- |
| CH-020 unicode | `audit-unicode.js`, 0 Cf characters in the dataset |
| CH-021 address | `addressLocality: Toronto`, no "York" |
| CH-001 500s | unknown service slugs return 404 |
| CH-002 redirects | all four legacy URLs 301 |
| CH-022 acupuncture | `/services/rehab/acupuncture` 200 |
| CH-023 Flowpresso | title is `Flowpresso® Therapy Toronto`, and the last three claim lines went 2026-10-13, below |
| CH-032 llms.txt | clean on all six original defects |
| CH-033 psychotherapy | its own description, not performance training's |

CH-013, in phase 2, is done too: both `/services/exercise-therapy` and
`/services/lifestyle-medicine/exercise-therapy` redirect to
`/services/movement-and-training`.

### CH-020 Strip zero-width Unicode from Sanity

Roughly 9,550 invisible characters render on every page. The contact page carries 17,190. Source is the address field in Sanity, contaminated by a paste from a rich-text source.

This is live in Google's index right now. The snippet for `/contact` displays the street address followed by hundreds of garbage characters.

**Surveyed 2026-08-17.** The dataset holds 680 documents, 113 of them content documents and 567 `sanity.*` system documents, mostly image assets. Contamination is confined to three documents:

| Document                                      | Type                 |
| --------------------------------------------- | -------------------- |
| `731dc48e-5025-4709-8a00-aaa49f84812c`        | `siteSettings`       |
| `ba90a190-6e64-4230-b483-7134689d667d`        | `contactPage`        |
| `drafts.731dc48e-5025-4709-8a00-aaa49f84812c` | `siteSettings` draft |

and to two fields on each, `contactInfo.address.street` (1,906 Cf) and `contactInfo.address.zip` (4 Cf). 5,730 Cf characters in total, all of them `U+200B`, `U+200C`, `U+200D` or `U+FEFF`. No portable text block, title, description, SEO field or alt text is affected.

In the street value the run sits in the middle, not at the end: `989 Eglinton Ave W` + 1,906 Cf + `, Suite 2`. It strips to exactly the CH-021 target, so the strip alone fixes `street` and `zip`.

The rendered counts above are higher than the stored count because the address is emitted five times per page and nine times on `/contact`, at 1,910 Cf per emission. Fixing the one `siteSettings` document clears 9,550 characters from every page at once. There is no per-page work here.

Scope was narrowed from the original "walk every document" brief to a targeted patch of those three documents. Walking all 680 would have the trim step rewrite legitimate values across 556 image assets for no benefit. Two scripts:

```powershell
node scripts/audit-unicode.js            # read-only survey, exit 1 if contaminated
node scripts/fix-address-unicode.js      # dry run, prints the diff, writes nothing
node scripts/fix-address-unicode.js --apply
```

The patch script covers CH-020 and CH-021 together and separates its dry run into a mechanical section, strip and trim, and an editorial section, the value changes that need sign-off. Patches carry `ifRevisionID`, so a concurrent Studio edit fails the mutation instead of overwriting it.

The mechanical pass is scoped to `contactInfo.address.*`, not to every string field on the three documents. Trimming is the only part of the script that can change a value nobody asked to change, so it stays inside the object the survey bounds. Consequence: trailing whitespace survives elsewhere on these documents, in `siteSettings.contactInfo2.address.*`, `contactPage.howToGetHere`, `contactPage.parking` and `contactPage.branchName2`. None of it carries Cf characters and none of it is a defect on its own. Do not assume CH-020 left the dataset trimmed.

```powershell
# Acceptance
node scripts/audit-unicode.js
```

**Audit the dataset, not the rendered pages.** Counting Cf characters in fetched HTML under-reports, because `app/llms.txt/route.ts` normalises whitespace and JavaScript's `\s` matches `U+FEFF`. See CH-032. The audit script queries Sanity directly for that reason, and it also names the document and field to fix, which rendered output cannot.

**The audit covers Cf only, not Cc.** `\p{Cf}` is the Format category. It does not match `U+0000` or the other C0 controls, which are category Cc. A clean audit run means no zero-width or bidi characters, not "no invisible characters of any kind".

This is not hypothetical. `scripts/retire-second-location.js` was committed on 2026-08-23 carrying a literal `U+0000` on line 158, used as the fallback sentinel in the geocode display check. It survived a passing audit, a passing `tsc --noEmit` and a correct dry run, and only surfaced because git flagged the file as binary and refused to diff it. It never reached Sanity, because the only value that script writes is `CORRECTED_DADDR` and that string was clean. The sentinel has been removed. If the audit is ever widened, widen it to Cc as well, and watch for the same class of thing in scripts rather than only in content.

### CH-021 Fix the address fields

Currently `addressLocality` is `"York, "` with a trailing comma and space. `streetAddress` and `addressRegion` also carry trailing whitespace.

Set exactly:

```
streetAddress:   989 Eglinton Ave W, Suite 2
addressLocality: Toronto
addressRegion:   ON
postalCode:      M6C 2C6
addressCountry:  CA
```

Type these by hand. Do not paste from any source, including this file.

The `Toronto` change matters. Nothing in the current structured data asserts Toronto anywhere, which is the descriptor everyone searches.

The address lives in Sanity at `siteSettings.contactInfo.address.{street,city,state,zip,country}`. `lib/structured-data.tsx` maps those onto `PostalAddress` in `buildPostalAddress()`, where `street` becomes `streetAddress`, `city` becomes `addressLocality`, `state` becomes `addressRegion`, and `zip` becomes `postalCode`. `country` already falls back to `CA` when empty. This is a content fix, not a code fix.

### CH-001 Fix the 500 on unknown service slugs

`/services/[service]` throws HTTP 500 for any slug not present in Sanity. Confirmed on `/services/primary-care`, `/services/chiropractic`, `/services/physiotherapy`, `/services/massage-therapy`.

Repeated 5xx responses cause Googlebot to reduce crawl rate across the whole domain. A 404 does not.

Call `notFound()` when the Sanity query returns null. Add `not-found.tsx` to the segment. Audit every other dynamic route for the same pattern.

Two places need changing, not one. The 500 itself originates in `generateMetadata` at `app/services/[service]/page.tsx:59`, which destructures `const { seo } = servicePage!` and throws when the query returned null. Separately, the component body at line 29 returns `null` instead of calling `notFound()`. Fixing only the component body leaves the 500 in place.

```bash
# Acceptance: all should return 404, none 500
for u in /services/primary-care /services/chiropractic /services/physiotherapy /services/massage-therapy /services/nonsense-slug; do
  curl -sS -o /dev/null -w "%{http_code} $u\n" "https://www.curatehealth.ca$u"; done
```

### CH-002 Redirect legacy service URLs

301 in `next.config.js`:

```
/services/primary-care    -> /services/rehab
/services/physiotherapy   -> /services/rehab/physiotherapy
/services/chiropractic    -> /services/rehab/chiropractic-care
/services/massage-therapy -> /services/rehab/massage-therapy
```

### CH-022 Fix the acupuncture slug

Current slug is `acupunture`. The correct spelling 404s, so any inbound link built to the sensible spelling dies.

Change the Sanity slug to `acupuncture`. 301 from `/services/rehab/acupunture`.

### CH-023 Fix the Flowpresso title

`/services/recovery-sanctuary/flowpresso-therapy` has the title "Flowpesso Treatment & Services."

This page ranks first in Canada for "Flowpresso Toronto." It has a typo in its title tag.

There are three spellings live across the site: "Flowpesso" in the title, "flowpresso" in the URL, "Flowspresso" in llms.txt. Correct spelling is **Flowpresso**. Grep the whole codebase and dataset for all three.

New title: `Flowpresso® Therapy Toronto | Curate Health`

**Corrected 2026-09-10.** This ticket originally specified `FLOWpresso Therapy Toronto`, with the all-caps FLOW copied from the manufacturer's own styling, and `scripts/fix-flowpresso-spelling.js` applied it. Frank's ruling is "It's Flowpresso®, never FLOWpresso." Four spellings have now been live at various points, so treat this line as the only correct one and do not restore the all-caps form from an older reading of this ticket.

`scripts/fix-flowpresso-capitalisation.js` fixes the ten occurrences in Sanity. The registered symbol goes everywhere, titles included. It was first left out of `seo.pageTitle` on the reasoning that a title is the string Google truncates hardest; Frank confirmed on 2026-09-10 that he wants it there, and the title has room.

That script also reported four things on the same page that needed a decision rather than a replace. **All four are closed as of 2026-10-13.**

- The **"FDA Approved" claim** was the one that mattered. Flowpresso holds 510(k) clearance, not premarket approval, and the page now says so. See the FDA section below.
- The **grammatical slip in `benefits.title`**, "Why Choose Curate Health's for Flowpresso® Therapy?", now reads "Why Choose Curate Health for".
- **"clinics" in a benefit subtitle** went with the same pass. "One of the few clinics to provide Flowpresso® Therapy in Toronto" breaks the rule that Curate Health is a space, and the same claim on /services already read "one of the few spaces in Toronto", so the two now agree. "ensuring you receive the highest quality care" went at the same time, a superlative against the tone rule.
- **"transformative" in `cta.ctaText` stays.** Frank cleared the word on 2026-10-11.

One more went with them, not on the original list: `intro.subtitle` read "Enhance Your Recovery with Advanced Compression Therapy - Overcoming Recovery Challenges", two headings joined by a hyphen standing in for a dash, the second repeating the first. It is the first half alone now.

`scripts/fix-flowpresso-capitalisation.js` is unchanged and still only does the spelling. These three were applied directly, transaction `UAIn8zgTVuj4HCTBS5YhXh`, after `sanity-backup-2026-10-13-before-flowpresso-claims-documents.tar.gz`.

**The quote on that page stays**, one of the seventeen unsigned first-person lines Frank settled on 2026-10-11.

### CH-032 Regenerate llms.txt

`curatehealth.ca/llms.txt` returns 200 and is wrong in five ways:

1. Address carries the Unicode contamination
2. The psychotherapy entry reads "Enhance your strength, endurance, and agility with Curate Health's performance training treatments." Wrong service entirely
3. Flowpresso spelled "Flowspresso"
4. Rehab hub labelled "Primary Care," which Curate does not offer
5. Every URL uses the bare domain, which 308-redirects

This is what AI crawlers read. Regenerate from corrected Sanity data after CH-020 and CH-021 land. Do not hand-edit.

Sixth defect, found 2026-08-17. The route runs the address through a whitespace normalisation, and JavaScript's `\s` character class matches `U+FEFF`. All 409 `U+FEFF` characters in the street value are converted to literal spaces, which then collapse into a 357 character gap in the middle of the address. Combined with the empty locality this publishes:

```
989 Eglinton Ave W[1497 zero-width][357 spaces], Suite 2, York,, ON, M6C 2C6
```

Two consequences. The gap and the doubled comma disappear once CH-020 and CH-021 land, so no separate fix is needed. But the `\s` behaviour means **any Cf audit run against rendered output under-reports**, by the `U+FEFF` count: `/llms.txt` shows 1,501 Cf where the stored value holds 1,906. Audit the dataset instead, see CH-020.

**Two more defects, found and fixed 2026-09-18.** The file listed 24 of the 49 pages in the sitemap: none of the about pages, practitioner pages, products, hubs or legal pages, so every page built this year was missing. And it printed "[object Object]" for every practitioner's credentials, because `role` on Our Team is rich text and was read as a string. Practitioners now link to their pages with the credentials from their records. The About, Programs, Products and Optional sections are new, the last for the legal pages, per the llms.txt convention for links a reader can skip. Post descriptions use the meta description ahead of the excerpt, since the 2024 excerpts predate the content rules; one of them carries "unlocking".

`node scripts/audit-llms.js` fails on a sitemap page missing from the file, a listed page that does not answer 200, and template debris such as "[object Object]". Run against production before the fix, it named all 25 pages and all six practitioners.

The Curate Lifestyle pages, `/services/curate-lifestyle` and `/services/curate-lifestyle-program`, were live and missing from the sitemap as well as from this file. They have routes of their own rather than a slug under `/services`, so the sitemap's list of services never produced them. Both are in both now.

### CH-033 Fix the psychotherapy meta description

`/services/mental-health/psychotherapy` carries performance training's meta description. Someone searching for a therapist currently sees a snippet promising improved endurance and agility.

Write a correct description under 155 characters. Then check every other page for the same copy-paste class of error.

---

## Phase 2: technical foundation

### CH-003 Canonical tags

Zero canonicals across all 44 pages. Add via Next metadata, absolute URLs on `https://www.curatehealth.ca`.

**Done 2026-09-11.** Every page states its own address through `buildPageMetadata`, whose `path` option is now required, so TypeScript refuses a page added without one. The same value becomes `og:url`, which was missing on every page but the homepage. The homepage sets `/` in `app/page.tsx`. Never set a canonical in `app/layout.tsx`: it would be inherited by any page that forgot its own, declaring that page a copy of the homepage. Dynamic routes pass the address `resolve()` settled on, not the typed URL.

### CH-004 Unify the host

The site serves `www`. The sitemap, robots.txt, `og:url`, and every schema `@id` use the bare domain.

Pick `https://www.curatehealth.ca` since it's already serving. Update `metadataBase`, the sitemap generator, robots.txt, all `og:url`, all schema `@id` and `url`. Confirm the primary domain in Vercel.

The host has a single source: `BASEURL` in `app/site-settings.ts`, currently the bare domain. It is consumed by `app/robots.ts`, `app/sitemap.xml/route.ts`, `app/llms.txt/route.ts`, `app/layout.tsx`, and `lib/structured-data.tsx`. Changing that one constant covers all five. `metadataBase` is absent from `app/layout.tsx` and still has to be added.

**Done 2026-09-11.** `BASEURL` is `https://www.curatehealth.ca` and `metadataBase` is set from it. That one change also closed CH-005 (sitemap on www) and the last CH-032 defect (llms.txt links on the bare domain). Verified on a local render: 41 of 41 sitemap pages carry a canonical and `og:url` equal to their own www address, robots.txt and all 24 llms.txt links use www, and the schema graph's `@id` values do too. Still to confirm in the Vercel dashboard that www is the primary domain.

### CH-005 Regenerate the sitemap

All 44 `<loc>` values currently 308-redirect. Regenerate with `www`. Add `/services/lifestyle-medicine`, which returns 200 but is absent.

```bash
curl -sS -L https://www.curatehealth.ca/sitemap.xml | grep -c 'https://www.curatehealth.ca'
# then spot-check that no URL redirects
```

### CH-006 Title tags

17 titles contain "Curate Health" twice because the metadata template appends the brand to titles that already end with it. 20 titles exceed 60 characters.

Fix the template so it doesn't append when the Sanity value already ends in the brand. Then rewrite the affected titles to the pattern `{Service} Toronto | Curate Health`, under 60 characters.

Also fix: `/`, `/our-programs` and `/blog` share the homepage title and meta description verbatim.

### CH-024 Add missing metadata

`/about/pillars-of-health` has no title tag and no meta description.

### CH-025 De-duplicate the address

`contactPage` holds its own `contactInfo.address` object, a second copy of the one on `siteSettings`. The two have already diverged: `city` is `"York, "` on `siteSettings` and `"York"` on `contactPage`, and `country` is null on `siteSettings` and `"Canada"` on `contactPage`. Both had to be patched separately in CH-021, which is the problem in miniature.

`contactPage` should reference `siteSettings` rather than carry its own copy, so there is one address in the dataset. `lib/structured-data.tsx` already reads `siteSettings` only, so the schema graph is unaffected; the change is to the `contactPage` schema and `app/contact/page.tsx`.

**Second location retired, 2026-08-18.** The downtown location, "Curate Health - Downtown" at 777 Bay St inside the Centre for Sport and Recreational Medicine, is closed and is not returning. `contactInfo2` was removed from `siteSettings`, its draft and `contactPage`, and `branchName2` from `contactPage`, by `scripts/retire-second-location.js`.

One trap that script had to handle, worth knowing if the address model is touched again. `contactPage` held two map values and both were wrong for the element reading them. `contactInfo.mapLink` was a Google Maps _embed_ URL, byte-identical to `mapURL`, rendered as an `<a href>` at `app/contact/page.tsx:74` and `:186`, so the main Get Directions button opened a bare embed frame. The only real directions URL in the document, the only one carrying a `daddr`, was `contactInfo2.mapLink`, and it pointed at 989 Eglinton rather than 777 Bay. The working link for the main location was inside the object being deleted. The script retyped its `daddr` to the CH-021 address and moved it to `contactInfo.mapLink` before unsetting anything, preserving the `geocode` parameter that pins the Google place id.

The truthiness gate on that section was also fixed. It tested `contactInfo2 &&`, and an object holding only a `mapLink` is truthy, so the section rendered with a blank heading and an address line reading `undefined, undefined, undefined undefined`. It now tests for address content, and the address line is assembled from the fields that are present.

**Verified applied 2026-08-23.** All three documents now read `contactInfo2` absent and `branchName2` absent, sharing revision `Ryfm3zd62onQjpcVGEa7Om` from the 2026-08-18T13:07:52Z transaction. `contactPage.contactInfo.mapLink` carries the rescued directions URL with `daddr=989+Eglinton+Ave+W,+Suite+2,+Toronto,+ON+M6C+2C6`. Live `/contact` returns 0 Cf characters, no "York", and no `undefined, undefined` address line.

Re-running `scripts/retire-second-location.js` now exits 2 with "Could not find a daddr URL in contactPage.contactInfo2.mapLink". That is the rescue guard doing its job, not a regression. With nothing left to rescue the script refuses to delete rather than deleting blind. Read a second exit 2 from it as "already applied", and confirm against the dataset before concluding anything else.

**Two Google place ids for one clinic, found 2026-08-23.** Resolve this before further map, `geo` or `hasMap` work. It may be a duplicate Google Maps entity rather than stale data.

| Place id                                | Reached from                                                                                                                 | Resolves to                                                 |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `0x882b33a0bc00ca61:0x432786dbaf32d810` | `siteSettings.contactInfo.mapLink`, `contactPage.mapURL`, and the `geocode` on the rescued `contactPage.contactInfo.mapLink` | `maps/place/Curate+Health`, the named business entity       |
| `0x882b339f39d8e7ff:0xce828e8fdd1a6e50` | the two orphaned documents below                                                                                             | `989 Eglinton Ave W, York, ON M6C 2C6`, a plain address pin |

Everything live points at the first id, the business entity, which is the correct one. The `geo` coordinates specified in CH-008 match it. The second id is a bare address pin, it is the last place "York" survives anywhere in the dataset, and it sits about 30 m away, longitude `-79.4302559` against `-79.4306470`.

Two ids is not automatically two listings, a place pin and a business entity can coexist for one address. But if both exist as listings in Google Business Profile then the address pin is a duplicate competing with the real one and needs merging or removing there. That is a Google Business Profile task, not a code or dataset one, and the agency owns that surface. Confirm which it is before writing this off as stale data.

**The two orphaned 2024 documents are gone, 2026-09-13.** `3c69142c-598b-4b63-bf6b-7580b6c4f662` of type `contactInfo` and `bac4fbca-b3c3-4731-8361-fd88da774dcb` of type `contactDetails`, both last touched 2024-03-20, were deleted under CH-116. Between them they held the stale phone number `(728)-682-2618`, an address reading `West Corner Suite, 989 Eglinton Ave W,` and `York, ON, M6C 2C6`, and the duplicate place id above.

The duplicate place id survives in the backup and in Google, not in the dataset. It is still a Google Business Profile question, and the table above is still the record of it.

**Re-checked 2026-10-29, because the table above reads as a live defect and is not one.** Every place reference in the dataset points at the business entity, `0x882b33a0bc00ca61:...`: `contactPage.mapURL`, `siteSettings.contactInfo.mapLink` (the short `maps.app.goo.gl` link) and `directionsLink` (the `daddr` with its `geocode`). The address-pin id appears **nowhere**, and nothing anywhere in the dataset or the source says "York" as a locality. So **there is nothing left to fix in this repository**, and the two-id table is a record of what was found in August rather than a task.

**What remains is outside the repo and unverified.** Whether a second Google listing still exists for 989 Eglinton is a question about Google Business Profile, not about the site, and it cannot be answered by fetching a Maps URL: Maps renders in the browser, so a 200 from `curl` proves only that Google served a page. The agency owns that surface. **Do not report this as a site defect, and do not claim the duplicate is resolved either**, because nobody has looked.

**The two copies were not interchangeable, found 2026-09-12.** Every address
field matched byte for byte, as did email and phone. `mapLink` did not:

| Document       | Value                       | What it is                    |
| -------------- | --------------------------- | ----------------------------- |
| `siteSettings` | `maps.app.goo.gl/SGhuvv...` | the Curate Health listing     |
| `contactPage`  | `...?daddr=989+Eglinton`    | directions, starts navigation |

Two different links sharing one field name, not a duplicate. The directions one
is the URL rescued out of the second location above, and it is the only working
Get Directions URL on the site, so deleting `contactPage.contactInfo` outright
would have taken it with it and left the button opening a bare listing. None of
that is visible in the schema, which is why `scripts/audit-address-duplication.js`
asks the dataset rather than reading field definitions.

Resolved by giving `siteSettings.contactInfo` two named fields. `mapLink` is the
place link, read by the footer, by `hasMap` in the schema graph and by llms.txt.
`directionsLink` carries the daddr and is read by the Get Directions button.

**`siteSettings.contactInfo` was marked `deprecated` and `readOnly`,** with the
reason "Moved to Contact Page". That was backwards. It is the copy
`lib/structured-data.tsx`, the footer and llms.txt all read, so an editor
correcting the address on the contact page changed none of them, and could not
correct the one that mattered because the Studio had it locked. Both flags are
gone.

**Apply in two phases, one deploy apart.** `scripts/dedupe-address.js` refuses
to run both at once, because neither single ordering is safe: the whole mutation
before the code merges takes the address off the live contact page until the
deploy lands, and merging the code first leaves the Get Directions button
pointing at an empty `directionsLink`.

```bash
node scripts/dedupe-address.js                    # dry run, writes nothing
node scripts/dedupe-address.js --apply --phase=1  # additive, nothing reads it yet
#   merge the code, let it deploy
node scripts/dedupe-address.js --apply --phase=2  # removes what nothing reads now
node scripts/audit-address-duplication.js         # exits 1 until both have landed
```

**Both phases applied 2026-09-12.** Phase 1 in transaction
`ldqkD6gmBMFeJ0vzgrM4W3`, then #225 merged and deployed, then phase 2 in
`IIedXCuABj7j5F8r3FOnO0`. Verified on production: the contact page renders the
address, email and phone from `siteSettings`, the hero address opens the Google
listing, Get Directions carries the daddr, one map, no "undefined", no "York".
The footer address and `addressLocality: Toronto` in the schema graph are
unchanged. `node scripts/audit-address-duplication.js` exits 0.

One trap in that acceptance check, fixed after it fired. It compared the two
copies field by field, so once phase 2 deleted one of them every field read as
a disagreement and the finished state reported seven failures. The comparison
now only runs while there are still two copies to compare.

Phase 1 also patches the `siteSettings` draft, which autosaves in the Studio and
would otherwise put the old shape back on the next publish.

**Also removed, schema and query only.** `contactInfo2`, `branchName2`,
`mapURL2` and `businessHours2` were still defined on the schemas and selected by
`CONTACT_PAGE_QUERY` long after the data went. The second-location section of
`app/contact/page.tsx` went with them: it sat behind a gate that could never
open. `sanity.types.ts` and `schema.json` were regenerated, which is the reason
this could not be split into a smaller change.

**The committed generated files were older than the CLI, caught 2026-10-20.**
Regenerating for CH-107 produced a 19,000 line diff with 14,862 deletions,
which looks exactly like the trap below and is not it. Nothing was lost: the
exported type names went 112 to 130 with **none missing**, and three things
account for the shrink. 282 inline reference objects collapsed into 8 named
`*Reference` types. Portable text, which used to be inlined into every query
result, is now the named `BlockContent`. And `HOME_PAGE_QUERY_RESULT` gained
`videoFile.asset: { playbackId }` where it had been typed `null`, which is a
fix rather than a loss.

**So the optional-marker count is not a sufficient check on its own.** It went
3235 to 1827 here, in the direction the trap goes, because every inlined copy
carried its own `?:`. Compare the **exported type names** before and after
instead, and read what actually changed; the count only tells you to look.

**Regenerate with plain `sanity schema extract`.** Adding
`--enforce-required-fields`, which the committed file was not generated with,
flips roughly 5,000 optional fields to required across `sanity.types.ts` and
quietly removes the null-checking pressure from the whole codebase. `tsc` stays
green either way, so nothing catches it.

### CH-026 Tagged fetches can never be purged

As found: `sanityFetch` in `sanity/lib/client.ts` forced `revalidate: false` whenever `tags` were supplied, which cached the result indefinitely and made `revalidateTag()` the only way to purge it. Nothing in the codebase called `revalidateTag`, and no revalidation webhook existed, so the comment in that file described a purge mechanism that was never built.

Three call sites were affected, all of them search: `app/api/search/route.ts` with tags `search` and `search-index`, and `app/search/page.tsx` with `search-index`. The search index only refreshed on redeploy. Everything else used the 60 second default and self-heals.

This blocked CH-104 and CH-105. Practitioner pages and blog posts published through Sanity would not have appeared in site search until someone triggered a deploy, which makes the content look missing to anyone who searches for it.

**Resolved 2026-08-24 on `fix/search-cache-revalidation`.** Both halves were built. They are not redundant with each other.

_The webhook._ `app/api/revalidate/route.ts` accepts signed POSTs from Sanity and calls `revalidateTag` for `search` and `search-index`. This is what keeps search fresh in practice, within seconds of a publish.

_The time window._ `SEARCH_REVALIDATE_SECONDS` in `sanity/lib/client.ts`, currently 3600, applied at all three search call sites. **This exists as the backstop for the webhook failing silently. Do not remove it as redundant.** A webhook that stops firing emits no signal. Without the window, search would sit frozen on whatever it last saw, indefinitely, with nothing surfacing the fault.

One hour was chosen against the question "how long am I willing to serve stale content if the webhook silently stops firing", not "how fresh does content need to be". Restoring the old 60 and 300 second values would re-query on a fixed cadence regardless of the webhook, which makes the webhook decorative and masks its failure completely, so nobody would ever learn it had died. Much longer and newly published practitioner pages and blog posts stay missing from search long enough to look like the content does not exist.

**The endpoint fails closed.** With no `SANITY_REVALIDATE_SECRET` it returns 500 and purges nothing. A missing signature, a malformed header, the wrong secret, or a body altered after signing each return 401 and purge nothing.

**It does not reject stale deliveries, and must not be described as if it does.** `@sanity/webhook` verifies by re-encoding with the timestamp carried in the header, so a correctly signed delivery stays valid indefinitely. That is a replay window. It is acceptable here only because replaying a delivery just purges a cache that did not need purging.

**Purging is deliberately not routed by document type.** Every accepted delivery purges both tags. On a 44 page site a redundant purge costs one query against Sanity, while routing logic that silently misses a type costs content that never appears in search.

**Middleware trap.** The matcher in `middleware.ts` catches `/api/*`, and `publicPaths` did not include the new route. Left alone, switching coming soon mode on would have redirected the webhook POST to `/coming-soon` so the purge never ran, which is precisely the silent failure the time window exists to cover. `/api/revalidate` is now on the allowlist. The endpoint authenticates by signature and does not need that gate.

```powershell
# Acceptance, with the target running and SANITY_REVALIDATE_SECRET matching it
node scripts/test-revalidate-endpoint.js
node scripts/test-revalidate-endpoint.js https://www.curatehealth.ca
```

Seven checks. Signatures are produced with `@sanity/webhook`'s own `encodeSignatureHeader`, the same code Sanity signs with, so a pass means the endpoint agrees with the real sender rather than only with the test. A hand-rolled verifier tested against a hand-rolled signer would be self-consistent and could still be wrong about the real sender, which is why the official package is a dependency here.

**Log lines carry a `[revalidate]` prefix** so they can be grepped in the Vercel log stream.

```
[revalidate] ok, purged=search,search-index doc=contactPage/ba90a190-... ms=2
[revalidate] rejected, reason=missing-signature
[revalidate] rejected, reason=WebhookSignatureValueError
[revalidate] misconfigured, SANITY_REVALIDATE_SECRET is not set
```

**Configured by hand, not by Claude Code.** The webhook lives at sanity.io/manage under project `rwc5kyvy`, API, Webhooks.

| Setting     | Value                                                        |
| ----------- | ------------------------------------------------------------ |
| URL         | `https://www.curatehealth.ca/api/revalidate`                 |
| Dataset     | `production`                                                 |
| Trigger on  | Create, Update, Delete                                       |
| Filter      | `!(_id in path("drafts.**")) && !(_id in path("sanity.**"))` |
| Projection  | `{_id, _type}`                                               |
| HTTP method | POST                                                         |
| Secret      | the `SANITY_REVALIDATE_SECRET` value                         |

The filter excludes drafts, which autosave constantly in the Studio and would otherwise fire a delivery per keystroke burst, and `sanity.*` system documents, mostly image assets. It is deliberately coarse rather than a list of the 24 indexed types in `INDEX_DOCS_QUERY`, for the same reason the endpoint does not route by type.

`SANITY_REVALIDATE_SECRET` goes in three places, same value in each: the Vercel project environment variables, `.env.local` for local runs, and the Secret field on the webhook itself. Preview deployments are behind Vercel Deployment Protection and return a 302 to SSO, so the webhook can only be pointed at production.

### CH-013 Resolve the exercise therapy duplication

`/services/exercise-therapy` and `/services/lifestyle-medicine/exercise-therapy` are both titled "Exercise Therapy." Differentiate or consolidate with a 301 to the survivor.

### CH-027 Fix the rehab naming

`/services/rehab` uses three names for itself. URL says `rehab`, title says "Rehab", H1 says "Primary Care".

Use "Rehabilitation" throughout. Drop "Primary Care" entirely, on this page, in the nav, and in llms.txt. Curate does not offer OHIP primary care and the label attracts the wrong traffic.

### CH-011 H1 counts

`/our-programs` has two H1s. `/about/mission-and-values` has none. Exactly one per page.

### CH-007 Image sizes

**Done 2026-09-12.** 32 of the 53 `next/image` tags carried no `sizes`. 21
already had one.

The mechanism is worth stating correctly, because the original brief for this
ticket said "no `srcset`" and that is not what was happening. Without a `sizes` prop Next emits
a DPR-based srcset, `1x` and `2x`, sized off the declared `width`. Every phone
has a device pixel ratio of 2 or 3, so every phone took the `2x` candidate of a
desktop-width image. With `sizes` present Next switches to a width-based srcset
with `w` descriptors and the browser picks against the space it actually paints.
There was always a srcset. It was the wrong kind.

Three patterns, chosen by the layout rather than applied uniformly. Full-bleed
heroes and backgrounds take `100vw`. Card grids take a share of the viewport
matching the column count at each breakpoint. Anything with a fixed rendered
size states that size in pixels, read off its own size classes.

**A `sizes` that is too small is worse than none.** The browser picks a
candidate narrower than the width it paints and the photo renders blurry, while
a source grep still reports the image as fixed. That is why each value was read
off the element's Tailwind classes and its parent container rather than
defaulted to `100vw`, and it is the thing to check first if an image looks soft.

One case records a decision rather than a measurement. The image in
`components/layout/our-programs-page/explore-your-options.tsx` sits in a
`hidden lg:block` container, so the honest value is
`(min-width: 1024px) 50vw, 0px`. It is plain `50vw` instead: a `0px` branch
tells the browser the image needs no pixels at all, and anything fetching it
before the container becomes visible takes the smallest candidate in the set and
keeps it.

```bash
# Acceptance. Exits 1 if any next/image renders without a sizes hint.
node scripts/audit-image-sizes.js http://localhost:3000
node scripts/audit-image-sizes.js https://www.curatehealth.ca
node scripts/audit-image-sizes.js http://localhost:3000 --bytes   # weigh them
```

Measured with that script across 11 pages covering every image template:

|                    | next/image tags | with a sizes hint |
| ------------------ | --------------- | ----------------- |
| Before, production | 85              | 21                |
| After              | 85              | 85                |

`--bytes` on 33 of those images: 16.34 MB at the widest candidate against 1.88
MB at phone width.

**The script refuses a preview URL behind Vercel Deployment Protection** rather
than reporting zero images. The SSO page answers 200, so a counting check reads
as "nothing on this page" instead of "you were never shown this page". Verify on
a local dev server, per the preview note in the working rules.

Three images remain over 100 KB at phone width. Those are oversized source
assets in Sanity, which is CH-029, and no `sizes` value reaches them.

### CH-012 Security headers

**Done 2026-09-12.** Responses carried none of these. The only one present was
the `Strict-Transport-Security` Vercel adds on its own, which is untouched.

PHIPA and general security, not SEO. Do not let it be reported as SEO work.

Set in `lib/security-headers.mjs`, consumed by `headers()` in
`next.config.mjs`. Kept in its own file because `next.config.mjs` is already
200 lines of redirects. `poweredByHeader: false` went in at the same time, so
responses stop announcing the framework.

| Header                    | Value                                                           |
| ------------------------- | --------------------------------------------------------------- |
| `X-Content-Type-Options`  | `nosniff`                                                       |
| `X-Frame-Options`         | `SAMEORIGIN`                                                    |
| `Referrer-Policy`         | `strict-origin-when-cross-origin`                               |
| `Permissions-Policy`      | camera, microphone, geolocation, payment and nine more, all off |
| `Content-Security-Policy` | two policies, see below                                         |

`strict-origin-when-cross-origin` is the referrer choice that matters on a
clinic site: other sites get the origin and never the path, so nobody learns
which condition a visitor was reading about.

**Two policies, and exactly one per response.** Next applies every `headers()`
entry whose source matches, and a second `Content-Security-Policy` is sent
alongside the first rather than replacing it, at which point the browser
enforces the intersection. A broad site rule plus a Studio rule would therefore
hand the Studio both and break it, while the config looked right. The Studio
matches first and the site rule excludes it by negative lookahead.

**Write the lookahead against the segment, not the string.** The first version
used `(?!studio)`, which is a prefix test, so `/studios-that-do-not-exist` and
`/studio-ish` matched neither rule and shipped with **no security headers at
all**. It is `(?!studio$|studio/)` now, and the acceptance check exercises a
path shaped like that on purpose.

**`'unsafe-inline'` on script-src is deliberate, and it is a real limit.** A
nonce has to be minted per request, which makes every page dynamic, and this
site is static and ISR. That trades the caching model for a stricter script
policy on a marketing site with no authenticated surface. So do not describe
this CSP as an XSS backstop. What it does carry: script is blocked from any
origin not listed, plugin and object embedding are off, `<base>` is pinned, the
forms cannot be repointed at another host, and the site cannot be framed.

**`'unsafe-eval'` is scoped to `/studio`,** which needs it, and is added to the
site policy in development only, because `next dev` compiles with eval.

#### The allowlist is an inventory, not a guess

Taken from rendered production HTML and from what runs in the browser. When an
integration is added, add its origin in the same change.

| Origin                                                               | Needed by                  |
| -------------------------------------------------------------------- | -------------------------- |
| `cdn.sanity.io`                                                      | every photo                |
| `*.sanity.io`, `wss://*.api.sanity.io`                               | Studio, Presentation mode  |
| `*.mux.com`                                                          | hero video, poster frames  |
| `*.litix.io`                                                         | Mux playback analytics     |
| `www.googletagmanager.com`                                           | gtag.js                    |
| `*.google-analytics.com`, `*.analytics.google.com`, `www.google.com` | GA4 collect beacons        |
| `www.gstatic.com`                                                    | Mux player's Cast SDK      |
| `www.google.com`, `maps.google.com`                                  | the map on /contact        |
| `formspree.io`                                                       | contact and programs forms |
| `app.youform.com`                                                   | the Take The Survey popup, frame-src only |

**Youform was missing until 2026-12-10**, so the Take The Survey popup on every
page opened blank from the day this policy shipped. The audit reads headers and
cannot see a frame being refused, which is the paragraph below in practice.

**PostHog is deliberately absent.** It is proxied through `/ingest` by the
rewrites, so it is same-origin and `'self'` covers it. Adding
`us.i.posthog.com` would let a later change talk to PostHog directly and
quietly lose the proxy that keeps those requests past ad blockers.
`NEXT_PUBLIC_POSTHOG_KEY` is not in `.env.local`, so this path could not be
exercised locally. It cannot be blocked by this CSP either way.

**The Mux wildcard is load-bearing.** `stream.mux.com` is only where the player
asks. Mux redirects the manifest and every segment to a regional edge host
assembled from the region and the CDN of the moment, for example
`manifest-oci-us-ashburn-1-vop1.fastly.mux.com`, and the same playback switches
between `fastly`, `cloudflare` and `edgemv`. The first version of this file
listed the two literal hosts, and **the homepage hero video was blocked
outright**: the player retried every quality level, failed each one, and the
hero sat on its poster frame. Nothing in the source showed it. It took loading
the page in a browser and reading the console.

#### GA4 no longer runs in the Studio

Found while writing the policy. `app/layout.tsx` is the root layout, so gtag.js
loaded on `/studio` too, which meant editor sessions counted as site traffic in
the same property the marketing numbers come from, and it meant widening the
Studio policy to let the marketing stack through. Both are wrong. GA4 now sits
in `components/shared/google-analytics.tsx` behind a pathname check, and the
Studio policy allows neither googletagmanager nor the collect endpoints.

```bash
# Acceptance. Exits 1 on a missing header, a doubled CSP, or eval on a public page.
node scripts/audit-security-headers.js http://localhost:3000 --dev
node scripts/audit-security-headers.js https://www.curatehealth.ca
```

**Verified on production 2026-09-12**, after merge. All eight paths pass
without `--dev`, which is the run that proves `'unsafe-eval'` is absent from
the public policy: the dev server adds it on purpose, so only a production
response can show it gone. Checked in a browser at the same time: zero CSP
violations, `gtag` defined, the Mux hero at `readyState` 4 with no error, the
map iframe rendered, the Formspree action intact.

**The audit is necessary and not sufficient.** It reads headers, so it cannot
see a directive that blocks something the page needs. That part was checked by
loading the homepage, `/contact` scrolled to the map, `/cafe`, `/blog`,
`/our-programs`, `/about/our-team`, a service page and `/studio` in a browser
and reading the console: zero violations, `gtag` defined on the site and absent
in the Studio, Mux at `readyState` 4 with no error, the map iframe rendered,
the Formspree action intact. Do the same after changing a directive. A CSP
regression is invisible from the terminal.

---

## Phase 3: schema and structure

### CH-008 Expand the schema graph

The existing `MedicalClinic`, `LocalBusiness` and `Organization` graph is valid and better than most clinic sites. Problem is it's identical boilerplate on all 44 pages.

Add:

- `openingHoursSpecification` on the clinic entity
- `geo` with `latitude: 43.6997`, `longitude: -79.4306`
- `sameAs` array covering every owned profile: LinkedIn, both Instagram accounts, TikTok, Google Business Profile
- `Person` and `Physician` schema per practitioner, see CH-104
- `BlogPosting` with `author` on blog posts, see CH-105. No `reviewedBy`, which Frank declined on 2026-09-15
- `VideoObject` with `transcript` on video embeds, see CH-106
- `Event` on class listings, see CH-107
- `Course` on the Curate Lifestyle Program
- `Restaurant` or `CafeOrCoffeeShop` on `/cafe`, separate from the clinic entity

**Partly done 2026-09-12.** `openingHoursSpecification`, `geo`, `sameAs` and the
cafe entity are live. `Person`/`Physician`, `BlogPosting`, `VideoObject`,
`Event` and `Course` remain, and each is blocked on its own ticket.

_Hours._ Built from `contactPage.businessHours`, the same source as the visible
table on `/contact`, pulled into `SITE_SETTINGS_QUERY` rather than copied onto
`siteSettings`. Hours that disagree with the page they sit on are worse than no
hours, and Google shows these in the knowledge panel and in Maps where nobody
cross-checks them.

Frank confirmed on 2026-09-12: Monday to Friday 9:00 to 18:00, **Sunday 9:00 to
13:00**, Saturday closed. The stored data disagreed:
`daysOpen` held Monday to Friday only, and Sunday existed as an exception with
no hours, so `/contact` rendered nothing for a day the clinic is open. That was
a visible bug on the page, not only a schema gap. Fixed by
`scripts/add-social-and-hours.js`.

**All seven days are stated, the closed ones included.** A day left out says
nothing about itself, and nothing cannot be told apart from "we forgot to
mention it". schema.org has a way to say closed, `opens` and `closes` both at
`00:00`, so Saturday says it. Which days those are is derived from `daysOpen`,
whose meaning is exactly that, rather than stored as a second list the first can
drift away from. An open day whose hours will not parse is left out rather than
published wrong, and deliberately not reported as closed: sending somebody to a
closed door is the failure this guards against.

Be clear about what that buys. Google fills the hours in the knowledge panel and
in Maps from the Google Business Profile, not from the page, so this changes
little there. It matters to everything that reads the page directly.

_Geo._ `43.6997, -79.4306`, taken from the Google place entity the map link
resolves to rather than from geocoding the address string. This address has two
place ids, a business entity and a bare address pin about 30 m apart, per the
CH-025 notes. These are the business one.

_sameAs, and why it is split._ `sameAs` is how a search engine confirms a
profile and a business are the same entity, so an array has to describe one
entity rather than the group. `socialMedia` entries carry an `entity` field,
`clinic` or `cafe`, and `lib/structured-data.tsx` splits on it. The clinic gets
LinkedIn, the clinic Instagram, TikTok, Facebook and the Google Business
Profile. The cafe gets its own Instagram and its own Google listing. Entries with no `entity` set count as
the clinic, which is what every profile stored before the field existed is.

Every URL was fetched and confirmed to resolve before being written. The TikTok
URL is stored without the `?is_from_webapp=1&sender_device=pc` query string,
which describes the browser session it was copied from rather than the profile.

The Google Business Profile is `https://maps.google.com/?cid=4838984602728192016`,
held in `lib/structured-data.tsx` rather than in Sanity because it is an
identity claim rather than editorial copy, and because it would otherwise appear
in the footer beside the address, which already links to the same listing. The
CID is the second half of the place id above converted to decimal, and it was
opened in a browser and confirmed to load "Curate Health" at 989 Eglinton rather
than trusted from the arithmetic.

**The cafe has its own Google listing**, confirmed by Frank on 2026-09-12 and
verified in a browser: place id `0x882b3331c51bdd03:0xbc4f43925e7428c`, which is
genuinely distinct from the clinic's, so Google already holds the two apart. It
sits on the cafe entity's `sameAs`. That listing is worth more than the
Instagram split on its own, because a correct `sameAs` on a thin entity is still
thin.

**The cafe follows the clinic, reversed 2026-09-12.** An earlier pass removed
the cafe's `openingHoursSpecification` on the reasoning that giving it the
clinic's hours asserted something nobody had confirmed. Frank then confirmed it:
the cafe keeps the clinic's hours, address and phone, and when the clinic's
change the cafe's change with them.

So the cafe reads the same fields rather than holding copies. It has no hours
field, no phone field and no address of its own, on purpose. A second set would
let the two drift the moment somebody edited one, which is the failure CH-025
spent a whole ticket undoing for the address. Give the cafe its own fields at
the point it genuinely keeps its own hours, and update its Google listing in the
same change.

`components/layout/cafe-page/cafe-hours.tsx` shows them on `/cafe`, with the
address and phone, because the cafe's Google listing now points at that page and
it previously answered none of those questions. It also keeps the page honest:
the `CafeOrCoffeeShop` entity there publishes `openingHoursSpecification`, and
markup is supposed to describe what the page shows.

_The footer._ Social links now carry brand icons, via
`components/shared/social-icon.tsx`. `lucide-react` has Instagram, Facebook,
LinkedIn and YouTube but **no TikTok**, so that one path is inline. Matching is
loose, so "Instagram (Cafe)" finds the Instagram mark, and an unrecognised
platform falls back to the arrow the footer used before, so a new platform
renders as a plain link rather than as nothing.

The platform name stays beside each icon. Five marks in a column with no labels
is a guessing game, and two of these go to different businesses.

`components/shared/footer-mobile-accordion.tsx` was not checking `isActive`,
only the desktop footer was, so switching a profile off in the Studio hid it on
desktop and left it live on phones.

```bash
node scripts/add-social-and-hours.js   # dry run, re-runnable, writes only what is missing
```

**Do not add `FAQPage`.** Google shut the FAQ rich result down on 2026-05-07, and the markup does not drive AI citation either. It was dropped from the list above when CH-101 was closed. Adding it now produces nothing.

**Do not add `aggregateRating`.** Google withdrew rich result support for self-serving reviews on LocalBusiness and Organization entities, so it produces nothing. Separately, Ontario's colleges restrict testimonial use in professional advertising and this may fall under that. Frank is checking with CCO. Leave it out.

### CH-009 Breadcrumbs

None anywhere, and no `BreadcrumbList` schema. Add a component on every page more than one level deep, with matching markup.

**Blog posts only, since 2026-09-20. Frank's call, and it is not a bug to fix.** The trail came off all 41 other pages. His reasoning: the service, treatment and product pages already show a second menu under the header and the line repeated it, and the about, practitioner and legal pages are one click from a hub that lists them. A blog post has neither, so it keeps its trail.

What that costs, so nobody rediscovers it: Google draws the breadcrumb line in a result from this markup, so those results show the bare address instead. Nothing else changes. Every page is still linked from its hub, which is what crawling depends on, and `scripts/audit-orphans.js` still proves it. `lib/breadcrumbs.ts` now holds only `postCrumbs`, and `scripts/audit-breadcrumbs.js` fails if a trail appears anywhere but a post.

**Done 2026-09-13.** 35 pages carry a trail, the 8 hubs carry none, and the
homepage carries none.

Every trail is decided in `lib/breadcrumbs.ts` and rendered by
`components/shared/breadcrumbs.tsx`, which emits the visible list **and** the
`BreadcrumbList` from the same `Crumb[]`. They cannot disagree, because there
is no way to add one without the other. Google checks that the markup
describes what the page shows.

**The trail is the hierarchy, not the URL, and that is the point here.**
Treatments live flat at `/services/physiotherapy`; the restructure took the
category out of the URL. The category is still real, and after the flattening
the breadcrumb is the only thing on the page that says Physiotherapy sits under
Clinical Care. So the trail reads Home > Services > Clinical Care >
Physiotherapy, four items over a two segment URL. schema.org and Google both
treat `BreadcrumbList` as a statement about position in the site rather than a
copy of the path, so this is allowed, and it puts back a signal the
restructure threw away.

**`/legal/*` omits the Legal level rather than rendering it unlinked.** There
is no `/legal` index and none is planned. Google's guidance expects a URL on
every item except the last, and an intermediate `ListItem` without one risks
the trail not being shown at all, which is the only reason to build these. So
it is Home > Terms of Use, which is both complete and true. If a `/legal`
index is ever built, add the level in `lib/breadcrumbs.ts` and nowhere else.

**Names come from the navigation, not from the page's own heading.** The five
about pages are named in `ABOUT_PAGE_NAMES`, matching the strings in
`SITE_SETTINGS_QUERY` and `ABOUT_INDEX_QUERY`. `/about/pillars-of-health`
carries the heading "Redefining Holistic Wellness with the 5 Pillars of
Health", and a crumb has to match the link the visitor followed. Rename one and
rename it in all three.

**Crumb names are trimmed.** `treatments.title` for Outdoor Pilates is stored
as `"Outdoor Pilates "`. Untrimmed, the rendered HTML collapses that space and
the JSON-LD keeps it, so the two disagree over an invisible character, which
the acceptance check caught. Trailing whitespace in the dataset is a known
leftover, see the CH-020 note.

```bash
# Acceptance. Exits 1 on a missing trail, a mismatch between what is shown and
# what is published, an intermediate item with no URL, a crumb pointing at a
# non-200, or a hub that grew a trail it should not have.
node scripts/audit-breadcrumbs.js http://localhost:3000
node scripts/audit-breadcrumbs.js https://www.curatehealth.ca
```

That check was run against production before the merge, where it reported all
35 pages missing a trail, which is what proves it is looking.

### CH-010 Orphaned pages

Seven pages are unreachable by internal link from the homepage within three hops:

```
/products/tens-machines
/products/compression-stockings
/products/custom-foot-orthotics
/products/profession-grade-supplements
/products/custom-knee-braces
/services/lifestyle-medicine/nutritional-counseling
/services/lifestyle-medicine/exercise-therapy
```

Build a `/products` index linked from the main nav. Link the two lifestyle-medicine children from their parent and from `/services/curate-lifestyle`.

Add `Product` schema to all five product pages. These also feed Google Business Profile's products field, which the agency is handling.

**Done 2026-09-12.**

**They were not orphaned for lack of a link. They were orphaned by two links
that went nowhere.** The Products entry in the main navigation and the Products
entry in the footer both pointed at `/#products`, an anchor to a carousel on the
homepage. A crawler following either arrived back where it started, so the five
product pages sat outside three hops with nothing but the sibling nav on the
product pages themselves connecting them.

That is why a grep would not have found this, and why the acceptance check is a
crawl. Searching the navigation data for "products" finds both entries and
concludes the pages are linked. Only following the link shows it is an anchor.

`/products` is built and both navigation entries now point at it. Building the
page alone would have fixed nothing.

The two lifestyle-medicine children in the list above were already resolved by
the category restructure, not by this ticket. `nutritional-counselling` lives
under `clinical-care` and is reachable; `exercise-therapy` under the retired
`lifestyle-medicine` is switched off, and `exercise-rehab` under
`movement-and-training` is the live one.

`Product` schema is on all five pages, **deliberately without an `Offer`**.
Pricing is out of scope on this project and lives in Jane, so a price in markup
would be a number the site itself cannot show, and a stale one is worse than
none. These are also fitted rather than added to a basket. The index carries
`ItemList` rather than five more Products, so the same entity is not declared on
two URLs.

`/products` is the only page on the site whose title and description are not
editable in Sanity, because there is no `productsPage` document to hold them.
Worth one eventually.

```bash
# Acceptance. Crawls three hops from the homepage and exits 1 on anything
# in the sitemap it cannot reach.
node scripts/audit-orphans.js http://localhost:3000
node scripts/audit-orphans.js https://www.curatehealth.ca
```

Measured with that script, same run on both:

|                   | sitemap URLs | unreachable |
| ----------------- | ------------ | ----------- |
| Production before | 41           | **5**       |
| This branch       | 42           | **0**       |

**The crawl ignores the React payload and strips anchors.** Following URLs out
of the Flight data would credit the site with links a crawler never sees, and
treating `/#products` as distinct from `/` is precisely the mistake that hid
this for as long as it lasted.

### CH-028 Alt text

23 images with missing or empty alt. Two are missing the attribute entirely, both using asset `a6cdfe9c...-4160x6240.jpg` on `/services` and `/services/curate-lifestyle`.

Concentration: `/our-programs` 7, the two blog posts 6, `/services/curate-lifestyle` 3, `/cafe` 2, `/` 2.

Draft descriptive alt text from page context. Frank approves before it goes in.

**Done 2026-09-13.** 20 blanks across 43 pages, now 0. Six were genuinely
decorative and stay empty.

**The alt text was written from the images, not from the page context this
ticket describes.** Every photo was fetched and looked at. Writing a
description of an image nobody opened is inventing content, and it shows: the
first draft called the essential series photo a resistance band exercise, and
Frank corrected it to a functional pulley machine.

**Two of these would have gone nowhere as data, fixed in #235 first.**
`GET_POST_BY_SLUG_QUERY` selected `"alt": image.alt` while the post schema
stores it at `sectionImage.alt`, so all six blog values would have rendered
empty whatever an editor typed. `ourPrograms.exploreYourOptions.image` had no
alt field in the schema, the query or the component. Check the path end to
end before drafting copy for a field.

**Three alt shapes are in use across the schemas**, and a projection has to
match its own:

| Shape | Schemas |
| ----------------------------------- | --- |
| alt inside the image type | 17 |
| alt beside it, in a wrapper object | 6, including `cafePage` and `treatment` |
| a renamed sibling, `heroAlt`, `ctaBgAlt` | 3 |

Not worth normalising. A migration touches every document and every query to
change nothing a visitor sees, and would risk the exact bug it prevents. The
defence is the check: stored alt was compared against rendered alt across 249
images on 43 pages, and after #235 there are no other mismatches.

**Two alt values were already live and wrong.** One misspelled kombucha. The
other was an entire assistant reply pasted into the field, `Here's the alt
text: Alt Text: "...`, preamble, label and unterminated quote, visible in the
markup of `/cafe`. Read what goes into these fields.

**"What we cook with" was merged into "Food Is Medicine",** cafe sections 6 to
5. That section was added in #230 without an image, so it rendered a bare
`<img>` with no source, and the library holds no photograph of ingredients in
the cafe's own register: those five photos are phone shots of real items in
the space, and a styled stock flat-lay sits visibly outside it. The specifics
lead the merged paragraph, because straight concatenation opened on claims any
cafe could make and buried the only lines nobody else can say. Split it back
out when there is a real photograph of the ingredients.

```bash
# Acceptance. Exits 1 on any image without alt that is not on the
# decorative list inside the script.
node scripts/audit-alt-text.js https://www.curatehealth.ca
node scripts/audit-alt-text.js --sanity   # names the document and field
```

**Until 2026-09-18 this check read production whatever address it was given.** It took the sitemap from the target and then fetched the addresses written in it, which always name the live site, so a run against a local build checked the live pages. Results reported against production stand. Any "passes locally" before that date was a production result. It now reads the target's own pages, like the other checks.

**Patch the array, not its indexes.** `scripts/apply-alt-text.js` writes
`additionalSections` whole, because removing one entry shifts every index
after it. Its first run pushed three `additionalSections[n].sectionImage.alt`
patches and then the array write in the same transaction; Sanity applied them
in order and the array overwrote all three with the values it had read
beforehand. The script reported success and three alt values were silently
lost. Indexed patches to an array being rewritten in the same transaction are
always lost. Fold them into the array instead.

---

## Phase 4: content structure

### CH-101 FAQ blocks, closed 2026-08-29

**Closed, not rescoped.** The original brief was six to eight questions at the bottom of every service page, marked up with `FAQPage`, on the rationale that this was the largest single gap between the site and being cited in AI answers. That rationale does not survive the evidence, and no smaller version of the ticket survives either.

`FAQPage` markup buys nothing. Google shut the FAQ rich result down on 2026-05-07 and has since removed the supporting Search Console report, the Rich Results Test coverage and the API behind it. The feature documentation is gone. The type is still valid schema.org and existing markup causes no errors, but this site carries none, so there is nothing to preserve and nothing to gain by adding it.

Markup does not drive AI citation either. Ahrefs tracked 1,885 pages against roughly 4,000 controls between August 2025 and March 2026 and found no significant uplift on AI Mode or ChatGPT, and a small significant decline on AI Overviews. Separately, a February 2026 test had both ChatGPT and Perplexity extract planted data out of deliberately invalid JSON-LD, which indicates these systems read the visible text and do not parse the markup.

That leaves only the claim that question-and-answer formatting beats ordinary prose answering the same questions. Nothing credible supports it. The guidance circulating on question counts and placement comes from SEO blogs synthesising each other rather than from published methodology, and an earlier draft of this rescope repeated those numbers before they were checked. Do not reintroduce them.

**Ignore the "3.2x" figure.** A claim that FAQ schema produces 3.2 times the AI Overview citation rate, attributed to Princeton and Moz at WWW 2026, circulates widely across SEO blogs and will surface in any fresh search on this topic. It has no paper title, no named authors, no DOI and no primary link. Checked 2026-08-29 and could not be traced past a single news post. Do not let it back into this file or into a recommendation.

**What replaces this ticket: nothing standalone.** Where the front desk repeatedly fields the same question about a service, answer it in that page's body copy as part of content work already scheduled for the page. That needs no ticket and no rollout across 44 pages. It still needs practitioner sign-off, since every answer on a clinic site is a health claim.

Do not rebuild this as accordions. CH-104 records that the practitioner bios are already trapped in accordions with `data-state="closed"`, leaving 191 words of visible text on the team page. Collapsed FAQ content would repeat a defect this project is already paying to fix.

The gap this ticket claimed to fill is real, and CH-105 is what fills it: six credentialed practitioners and zero bylines. Author and credential signals are what the helpful content systems and the AI engines filter medical content on.

### CH-104 Individual practitioner pages

The bios are written and stored in Sanity. They are not the problem.

The problem is they render inside accordions with `data-state="closed"`, and there are no individual URLs. All six practitioners live on one page at 191 words of visible text. A search for any practitioner by name lands nowhere useful.

Create a page per practitioner at `/about/our-team/{slug}` using the bio content already in Sanity. Each page carries credentials, registration number, training, what they treat, and a direct Jane booking link for that practitioner.

Mark up with `Person` and `Physician` schema including `sameAs`, `alumniOf`, `hasCredential`, `medicalSpecialty`.

Keep the team page as the hub. Make each card link to its page rather than opening an accordion.

Dr. Leong's page is the priority. His triple certification is the strongest differentiator Curate has and it currently exists as body copy rather than a structured entity.

Add Claire, who is missing from the team page entirely.

**Done 2026-09-14.** Seven pages at `/about/our-team/{slug}`, the team page is
a hub of links, and the accordions are gone.

Measured on the rendered page, which is the only place the defect was ever
visible: **203 visible words on one team page, now 2,164 across seven.** The
bios were always in the markup, inside accordions carrying
`data-state="closed"`.

**Two lines of this ticket are stale and were not built.** Registration
numbers: the restructure brief settled that they belong on a receipt, not a
public page, and `sanity/schemas/practitioner.ts` says so at the top. A short
bio: no such copy exists for anyone and Frank chose on 2026-09-07 to drop the
field rather than have one written.

**Services offered is derived, not stored.** A treatment lists who provides
it, and the practitioner page asks which treatments point back. There is
deliberately no field holding the same fact twice. **No treatment names a
practitioner yet**, so that section is empty on all seven until someone fills
the `practitioners` list on the treatment documents.

**Commonly treats is empty on all seven, and that is the correct state.**
Everything in it reads as a clinical claim and needs the practitioner's own
sign-off. Do not draft it from their bios.

**The booking block has three states**, and the third is the one to preserve.
A Jane URL gives a button to that person's own booking page. No Jane URL gives
the note and the CTA the record carries, which is Dr. Leong: not publicly
bookable, reached through the Curate Lifestyle Program. Neither gives no block
at all rather than a button pointing somewhere generic, which is Rooj.

**`generateStaticParams` cannot list the slugs on this route.** It would need
them at build time, and `sanityFetch` reads `draftMode()`, which throws outside
a request scope and fails the whole route build. **It returns an empty list
instead, since 2026-11-12**, which fetches nothing at build. This note used to
say every dynamic route here rendered on demand with ISR; without the empty
list they rendered on every request and were never cached, see "The
2026-11-07 audit". Adding a practitioner in the Studio still publishes their
page without a deploy.

**The fallback title drops the credential when it will not fit.** `| Curate
Health` costs 15 of the 60 characters Google shows, so the page title has 45.
"Safa Karoumi, Registered Psychotherapist (Qualifying)" is 53 and would be cut
mid-credential. Filling `seo.pageTitle` on the record overrides this.

```bash
node scripts/audit-practitioners.js http://localhost:3000
node scripts/audit-practitioners.js https://www.curatehealth.ca
```

Six checks, all against rendered pages. Run before this merged, it reported
all seven as 404, which is what proves it looks.

**The mapping was filled in 2026-09-14**, by
`scripts/apply-practitioner-mapping.js`. Three different provenances, and they
should not be confused when anyone revisits this:

| Source | What |
| --- | --- |
| Frank, against a corrected chart | every treatment to practitioner assignment, and the Recovery Sanctuary booking links |
| Dr. Gabriele and Dr. Leong, relayed | their own `commonlyTreats` lists, 24 items and 3 |
| Claude Code, at Frank's request | the other four clinical lists, written narrow and ordinary for the profession, **to be replaced** when each practitioner sends their own |

**Rooj's entry is not a clinical list.** She is a yoga teacher, not a regulated
health professional, so `commonlyTreatsLabel` is set to "Class focus" on her
record and the items are what her classes are for. That field exists for
exactly this: "Commonly treats" over a list of class focuses would read as a
clinical claim nobody made.

**Treatments now carry their own `janeBookingUrl`.** Every treatment's Book
button used to land on the Jane front page, leaving the visitor to find the
thing they had just been reading about. Recovery Sanctuary bookings each have
a treatment address in Jane; the button uses it when set and falls back to the
site-wide link when not.

**Three things still open, all of them Frank's:**

- **Claire Kim teaches Mat Pilates and is deliberately left off the site for
  now.** Frank's call on 2026-09-14: leave her out of Outdoor Pilates and off
  the team page until she is up and running, then add her everywhere at once.
  Her surname comes from Jane, "Mat Pilates Class with Claire Kim". **Raise
  this again rather than letting it lapse**, and do CH-030 in the same pass.
- **Ariel Zohar's photograph is 1001x685**, below the 800x1000 the crop needs,
  so it is upscaled and looks soft. A photograph to replace, not a value to
  lower. `scripts/audit-practitioners.js` names anyone in this state.
- ~~**Jane's own address still says "York".**~~ **Fixed, checked 2026-11-01**:
  Jane reads "989 Eglinton Avenue West, Suite 2, Toronto", agreeing with the
  site. It had read "...Suite 2, Suite 2, York" until September. **Do not
  raise it again.**
- ~~**Jane offers acupuncture with Dr. Frank Nhan only.**~~ **Fixed, checked
  2026-11-01**: Jane's acupuncture section lists Dr. David Gabriele, Dr. Frank
  Nhan and Ariel Zohar, the same three the site names. **Do not raise it
  again.**

**The team hub is the backup, not a rebuild.** Frank asked twice for the hub to
look exactly as it did before #238, and two attempts to reproduce it by hand
both changed things: the first redrew the card, the second rebuilt it as a
lookalike and also changed the order. On 2026-09-14 he asked for the original
to be restored instead, and that is what shipped: `app/about/our-team/page.tsx`
and `team-members-section.tsx` taken from `ffd80e0`, the commit live before
#238, with one change. "Learn More" and the photo link to the practitioner's
page rather than opening the bio in an accordion. `git diff ffd80e0` on those
two files shows nothing else. **When Frank asks for a revert, restore the files
from git and change only what he named.**

The hub still reads `ourTeam.teamMembers`, so its photos, credentials and order
are exactly the originals: Dr. Nhan, Dr. Gabriele, Dr. Leong, Safa, Ariel,
Andrew, Rooj. `ourTeam.practitioners` holds a different order and the hub does
not use it. The practitioner pages read the practitioner records, and every
team member name maps to one. Masonry lays cards out column first, so check the
order by position on the page rather than by reading the HTML top to bottom.

`components/shared/practitioner-card.tsx` is used only by the "Practitioners
offering this service" block on treatment pages.

**Every practitioner has a "Show on website" switch, since 2026-09-17.** Frank
asked for it to take Safa Karoumi off the site temporarily, and asked for it to
be standard for every practitioner, now and new ones. It is the `isActive`
field on the practitioner record, on by default. Switched off, that person
leaves the team page, their own page (which becomes a 404), the service pages
that list them, the Curate Lifestyle page, site search, the sitemap and
llms.txt, which catches up within the hour. Switched back on, all of it
returns, with nothing else to edit.

**The Studio warns about this on the switch itself, since 2026-09-20.** Turning "Show on website" off raises a validation warning on the field, in the editor's own words, saying that the page stays in Google until Google revisits, how to take it out sooner, and to cancel that removal before switching the person back on. A warning rather than an error, so the record can still be published switched off. `scripts/audit-practitioners.js` prints the same reminder whenever anyone is switched off.

**Switching someone back on has a step outside this repository.** Safa Karoumi's page was removed from Google by hand, through Search Console's Removals tool, on 2026-09-19, because a 404 sits in the results until Google recrawls it. That removal lasts about six months and hides the address whatever the site says. **Before flipping her switch back on, cancel the removal request in Search Console, then ask for the page to be indexed again through URL Inspection.** Otherwise her page returns to the site and stays invisible in Google. The same applies to anyone else taken off this way.

The team page and the Curate Lifestyle page read `ourTeam.teamMembers`, not
the practitioner records, so their queries drop any member whose name matches
a switched-off practitioner. **The two names must agree.**
`scripts/audit-practitioners.js` fails when an Our Team entry has no
practitioner record of the same name, and when anyone switched off still
shows on the team page, their own page, the sitemap or site search.

**Site search indexes whole documents, so it needs the filter too.** The first
version filtered the pages and missed search: with Safa switched off on
2026-09-17, her page, card and sitemap entry were gone, but searching "Safa"
still returned the team page, because the search index read every string in
the Our Team document, her bio included. Both `INDEX_DOCS_QUERY` copies, in
`app/api/search/route.ts` and `app/search/page.tsx`, now filter
`teamMembers` the same way.

**Blog bylines were already built, by Frank's developer, and were not changed.**
`components/shared/blog-author-byline.tsx` and `lib/author-team-link.ts`, from
commit `18ea307` on 2026-03-31. An empty author shows no byline; the "Curate
Health Team" option shows that name and links to `/about/our-team`; a named
team member links to that person. The only change here is where a named member
links, which was `/about/our-team?member={name}` and is now their page. Both
posts use the "Curate Health Team" option, so nothing on the blog changed.
`?member=` links on `/services/curate-lifestyle` were repointed the same way.

**Photos.** The individual practitioner pages crop through Sanity to one 4:5
frame at 800x1000, because they rendered each photo at its natural ratio and the
seven sources range from 0.65 to 1.50. The hub keeps the original fixed 300px
frame, which was already uniform, and honours a hotspot when one is set.
`urlForPractitionerPhoto` is the page crop.

**Jane links were read off the live booking site, not guessed.** Flowpresso is
`#/discipline/22/treatment/42`, under Recovery Sanctuary Classes behind that
section's "Show more". Acupuncture has a section of its own with no sessions,
only "Book by Practitioner", so its link is the section anchor Jane's own
navigation uses, `#/acupuncture`. Frank pasted `treatment/81` for Flowpresso;
that is Cold Plunge & Sauna. After writing a booking link to Sanity, a local
build can keep serving the old one for 60 seconds: request the page twice
before concluding the link did not land.

**The mockup commit went unpushed for a turn.** `git push origin <branch>`
pushes the local branch of that name, not the one checked out. A commit made on
`feat/practitioner-design` and pushed as `feat/treatment-booking-links` left
PR #239 without it while it was described as included. Push with
`git push origin HEAD:<pr-branch>` and confirm the remote log.

**The image builder throws rather than returning null** when handed an object
with no asset, so a `|| photo.url` fallback at the call site does not catch
it. A projection that selected the url but not the asset reference 500'd all
seven pages. `urlForPractitionerPhoto` guards before calling the builder now.

### CH-105 Blog architecture

Conditions will be covered in blog posts rather than standalone pages, so the blog needs to actually work. Currently two posts, last updated 16 December 2024, no taxonomy, no author attribution.

Build:

- Categories and tags for topic clustering
- Author byline on every post, linked to the practitioner page from CH-104
- `BlogPosting` schema with `author`, `datePublished`, `dateModified`
- Pagination
- RSS feed at `/rss.xml`, currently 404

**No reviewed-by line, decided 2026-09-15.** Frank declined the visible "Reviewed by {name}, {credentials}" line with a date, and the `reviewedBy` markup that went with it. Do not rebuild either, and do not report the absence as a gap. Nothing in search depended on it: Google's article markup does not read a reviewer, and schema.org defines `reviewedBy` on `WebPage` rather than on `BlogPosting`.

The byline work is the highest-value E-E-A-T item available. Google's helpful content systems filter anonymous medical content, and the AI answer engines apply the same test. Six credentialed practitioners and zero bylines is the gap.

**Bylines already existed** when this ticket was picked up, built by Frank's developer, see CH-104. Both posts show "Curate Health Team".

**Markup and feed built 2026-09-17.** Each post carries one `BlogPosting` node from `buildBlogPostingJsonLd` in `lib/structured-data.tsx`. Its dates are the two the page shows: `datePublished` is `publishedAt`, and `dateModified` is `_updatedAt`, the same value as the "Last reviewed" line, which finishes CH-111 for posts. The author is whoever the byline shows. The "Curate Health Team" byline becomes an Organization pointing at `/about/our-team`; a named team member becomes the Person node on their practitioner page, by the same `@id`; a post with no byline carries no author rather than one the page never shows.

`/rss.xml` lists every published post, and `/blog` and every post point to it with a link tag. The feed's description and the `/blog` meta description are one string, in `lib/blog-feed.ts`.

**Categories, tags and pagination are not built, by Frank's decision on 2026-09-17** to wait "further down the road", until the blog has posts to fill them: with two posts, each category page would hold one or two, which reads as thin, and pagination would have nothing to page. Raise it again once there are enough posts.

```bash
node scripts/audit-blog.js http://localhost:3000
node scripts/audit-blog.js https://www.curatehealth.ca
```

### CH-106 Video. CLOSED 2026-10-28, not built and not to be reopened

**There is one video on the site and it is a silent decorative background.**
A 38.5 second muted, autoplaying, looping clip behind the homepage hero. Two
other Mux assets are uploaded and referenced by nothing.

**So it gets neither a transcript nor `VideoObject` markup.** There is nothing
to transcribe, and marking it up would tell Google there is a video worth
showing in results which, when clicked, is wallpaper behind a headline. That
is markup describing something that is not there, which is the same mistake
CH-101 was closed over.

The original brief is left below for the record, and **every line of it is
either stale or unactionable**:

> The site hosts Mux video with zero `VideoObject` markup. YouTube accounts
> for roughly 18.8% of Google AI Overview citations, second only to Reddit.
> Add `VideoObject` schema with `transcript` on every embed. The 13 scripted
> Tai Chi clips in the content plan are the first candidates.

The 18.8% figure is about YouTube, which is a different surface from video
embedded on your own site, and the 13 Tai Chi clips do not exist. **If Curate
ever produces narrated video, this becomes a real ticket again** and the
markup is worth building then. Until a video with words exists, there is
nothing here.

**DO NOT RAISE THIS AS OPEN WORK.** It was recommended for closure on
2026-10-26, raised again twice after that, and Frank closed it on 2026-10-28
asking why it kept coming back. See the note on settled decisions below.

### CH-107 Class schedule. Built 2026-10-20

`/classes`, three classes, every day and time as text in the HTML with an
`Event` node each. Nothing on the site said when any class ran: the two with a
treatment page gave no day and no time, and Tai Chi had no page at all, so a
search for "tai chi Toronto" reached nothing of ours.

**The days and times were read off Jane, not taken from a note.** Its own
openings API under discipline 22, on 2026-10-20:

```
/api/v2/openings/for_discipline?location_id=1&discipline_id=22
  &num_days=7&treatment_id={id}&date=YYYY-MM-DD
```

| Class | Jane | Day | Time | Length | Drop-in |
| --- | --- | --- | --- | --- | --- |
| Outdoor Yoga Therapy | treatment 80 | Tuesday | 18:00 | 60 min | $30 |
| Outdoor Pilates | treatment 78 | Wednesday | 09:00 | 50 min | $30 |
| Tai Chi | treatment 112 | Sunday | 09:00 | 60 min | $30 |

CLAUDE.md had only the Sunday, and it was right. The other two days were never
written down anywhere.

**`num_days` is capped at 7**, so this is read a week at a time, and asking for
60 answers 422. Loop it rather than widening it. Reading too fast earns a 429
that persists for a while, so space the requests.

**Jane holds about a fortnight open, and that decides the whole design.**
Sixteen weeks ahead returned one Pilates opening and two Yoga ones. So there is
no reliable list of future dates to publish, and a page built off Jane would
publish a schedule that runs out. An `Event` with a date in the past is worse
than no `Event`. The **recurrence** is published for that reason:
`eventSchedule` with a `Schedule`, `byDay` and `repeatFrequency: P1W`, which is
what schema.org provides for a weekly class.

**This paragraph used to end "and what Google documents for a recurring
event". That was false, and it cost a Search Console error.** Google requires
`startDate` on an `Event` and documents no recurrence field at all. The
schedule shipped without one on 2026-10-20 and Google reported it on
2026-10-29. Each class now also states when it next runs, computed rather than
stored, which answers the real objection above because a computed date cannot
be in the past. See below.

**`scheduleTimezone` is America/Toronto, not an offset.** Jane returned the
same 9:00 AM class as `-04:00` in October and `-05:00` in November, which is
exactly what an offset gets wrong.

**The classes are not re-described.** Each entry references its treatment
document and takes the name, photograph and description from it, so there is no
second copy of a class's description to drift, which is what CH-025 spent a
whole ticket undoing for the address. The only new facts are a day, a time and
a length.

**WHEN A CLASS MOVES IN JANE IT HAS TO BE MOVED IN THE STUDIO.** Nothing
notices on its own, and nothing can: Jane has no public feed for a recurring
class.

**Tai Chi is on the schedule and has no page, deliberately.** It appears as a
name rather than a link. A page needs a page's worth of copy with Dr.
Gabriele's sign-off, which is a separate job; "Sunday at 9:00 AM with Dr. David
Gabriele, 60 minutes" is a fact, not a health claim, so there was no reason to
withhold it in the meantime. **Its block has no photograph**, which is also why
the row is a grid with a fixed first column rather than a flex row: with flex,
its heading started at the container edge while the other two started 328px in,
and three headings on two left edges reads as a mistake. The empty cell costs
some white space and keeps the scan line. A photograph for it is Frank's.

**The prices are on the page, which is a departure worth defending.** Pricing
is out of scope on this project and the product pages carry `Product` with no
`Offer` for that reason: their price lives in Jane and the site cannot show it.
A class is the cafe menu case instead. The price is one fixed number for one
drop-in place, the page shows it, and markup describes what the page shows. The
field is optional and starts empty, so emptying the three numbers in the Studio
takes them off the page and out of the markup together.

**The `ItemList` is the page's own entity, and the `Event`s are the classes.**
Same reasoning as `/products`: declaring a class as an entity twice would put
one thing on two URLs. The list points each class at its treatment page where
there is one.

**Four gates on one condition**, the document having classes on it: the route
404s, the sitemap omits the URL, llms.txt omits the line, and the band on
`/services/recovery-sanctuary` is not rendered. So the four cannot disagree and
nothing can link at a page that is not there.

**`/classes` is in the main menu, from 2026-10-24.** Frank asked for it. It
sits first in `navLinks`, which renders after Services, Programmes and About:
a class is something Curate offers rather than a resource, so it belongs
beside those rather than beside Blog and Contact. The band at the foot of
`/services/recovery-sanctuary` stays, so there are two ways in.

#### Each class has a switch, a photograph and editable details. 2026-10-24

Frank asked for all three, the switch because instructors go on holiday.

**`isActive` on each class, defaulting on.** Switched off, that class leaves
the page, the markup, the sitemap, llms.txt and site search, and everything
about it stays in the Studio, so switching it back on needs nothing else
edited. With every class off the page itself 404s, the band goes and the
Classes entry leaves the menu.

**Site search needs the filter too**, which is the CH-104 lesson exactly: the
index reads every string in a document, so without it searching a switched-off
class's name still returned `/classes`. Both `INDEX_DOCS_QUERY` copies filter
`classes` the same way `teamMembers` is filtered.

**`isActive != false`, never `== true`.** An entry written before the field
existed carries no value and must keep showing.

**One condition, five readers, one string.** `CLASSES_LIVE` at the top of
`sanity/lib/queries.ts`. The route, the sitemap, llms.txt, the band and the
menu all read it. Five copies would eventually disagree and leave something
pointing at a page that is not there, which is the whole point of the gate.

**A per-class photograph**, overriding the treatment page's hero, and the only
way the class with no page can have one. **An editable summary** the same way,
so the line here can be changed without touching the treatment page's meta
description.

**The fallback is chosen in the page, not in GROQ**, through `classPhoto` in
`lib/structured-data.tsx`, which the page and the Event markup both call so
they cannot name different pictures. It tests the **url** rather than the
object: an image field an editor opens and leaves empty is still a non-null
object, so a `coalesce` would shadow the fallback.

**Re-running `apply-class-schedule.js` no longer undoes a switch.** It writes
the whole document with `createOrReplace`, so it reads what is live first and
keeps each class's stored `isActive`. `--reset-switches` puts them all back on
deliberately.

**The meta description names all three classes**, so it goes slightly stale
while one is switched off. Left as it is: naming them is worth real search
traffic and a holiday is a week or two. It is `seo.pageDescription` on the
schedule document if a class is ever off for a long stretch.

##### Three GROQ traps, all of them already in this file, all hit again

Worth reading before touching a query, because each one fails quietly and the
symptom points somewhere else.

- **A backtick inside a GROQ comment ends the template literal.** Writing
  `sanity typegen` in backticks inside a `//` comment broke the file three
  separate times, and `tsc` reports it as "',' expected" on a line that looks
  fine.
- **GROQ takes `//` comments only.** A `/* */` block inside
  `SITE_SETTINGS_QUERY` silently broke that query and `LAYOUT_QUERY` with it,
  and the only symptom was twenty files failing to find
  `SITE_SETTINGS_QUERY_RESULT`.
- **`sanity typegen` drops a whole query it cannot type, rather than failing.**
  A `select()` returning two different object shapes, and a filter holding a
  `*[...]` subquery, are both legal GROQ and both unprintable to it. The
  generated file simply comes back missing that type. **Count the exported
  type names before and after a regeneration**: the query count in its own
  output is the thing to read, and it went 54, 51, 52, 53, 54 across this
  change while the errors moved around.

`components/shared/link-band.tsx` is the band, extracted out of
`cafe-menu-band.tsx` the way `ServicesNavigation` wraps `SectionNavigation`.
The cafe's rendered markup is byte for byte what it was: same classes, same
order, same two strings Frank chose on 2026-10-18.

```bash
node scripts/apply-class-schedule.js           # dry run, prints every word
node scripts/apply-class-schedule.js --apply
```

The script looks treatments and practitioners up **by title and name** rather
than carrying ids, so a wrong title fails the run instead of writing a
reference to the wrong document, and it checks the copy against the content
rules and the audits' own title and description limits before it will write. It
caught its own first description at 161 of 155.

Applied in transaction `0Lj1VPYD57uv9UHluRZ98Y`, after
`sanity-backup-2026-10-20-before-class-schedule-documents.tar.gz`.

**All 9 checks in `audit-seo-complete.js` pass with the page in**, along with
the security headers on 8 paths, the conversion events on 54 pages, and
`audit-booking-links.js` at 28 Jane and 0 Embodia. `audit-render-baseline.js`
reports `/classes` new and four changed: `/services/recovery-sanctuary` gains
the band, llms.txt and the sitemap gain their line, and `/cafe` is 224
characters shorter, which is the CTA dedupe from earlier the same day rather
than anything here.

**Open, and all of it Frank's:**

- **A photograph for Tai Chi**, which now has a field of its own on the
  schedule entry, and whether it should have a page. The copy would need Dr.
  Gabriele's sign-off.
- **Whether the three $30 prices stay**, per the departure above.
- **How many people the yoga and Tai Chi classes take.** Pilates says 12,
  which is his number from 2026-10-13. The other two are left empty rather
  than guessed from it.
- ~~**Whether the standing note is right for all three.**~~ **Settled by
  Frank's own edit, 2026-12-10**: the second line is his, "Comfortable
  activewear is recommended, and layers for the weather.", in place of "Wear
  workout clothes and bring layers for the weather". Transaction
  `j1iLHZc8TpZPCoFkzcPBBg`; `apply-class-schedule.js` carries it too, so a
  re-run does not revert it. **The Outdoor Pilates page keeps its own
  wording**, "Workout clothes, and layers you can add or peel off": Frank,
  asked, "No need to match". Do not align the two.
- Whether the Classes entry should also go in the footer Resources list,
  beside Contact, Products, Cafe and Blog. The menu has it; the footer does
  not, and that list carries no gate of its own, so it would need one.
- The Outdoor Yoga Therapy description the page reuses is pre-rules 2024 copy,
  "Connect with nature, improve flexibility, and find inner peace": a
  rule-of-three and three claims. It is its treatment page's own meta
  description, so it belongs with the 42 outstanding copy-review items rather
  than being quietly rewritten here.
- Its photograph is the 6500x3846 PNG that CH-029 names as the worst asset in
  the library.

#### The Events needed a startDate after all. Fixed 2026-10-29

Google emailed Search Console: `startDate` missing, critical, on three items,
plus `endDate` and `offers.validFrom` as suggestions. **The critical one was a
straight mistake in CH-107**, not a judgement that turned out badly. Google
requires `startDate` on an `Event` and its documentation never mentions
`eventSchedule` or `Schedule` at all, so publishing the recurrence alone bought
nothing from the one reader it was aimed at.

**The reasoning against a date was still right, and the fix keeps it.** Jane
holds about a fortnight open, so there was never a list of future dates to
publish, and a stored date would eventually be in the past. So the date is
**computed**, not stored: `nextOccurrence` in `lib/class-dates.ts` returns the
next time each weekly class runs. It is right by construction rather than by
being maintained, and it cannot be stale in the only direction that matters.

**`PAGE_REVALIDATE_SECONDS` is an hour, which cannot carry a date past its
class**: the soonest any of these starts after a rebuild is the following
morning.

**It is its own file because `lib/structured-data.tsx` carries JSX**, and Node
24 runs a `.ts` file directly but not a `.tsx` one. That is what makes
`scripts/test-class-dates.ts` possible, and the test is the point: this is the
only arithmetic on the site that can be wrong in a way nobody notices for
months.

**The offset is read off the zone, never assumed.** `2026-11-01` is the day
the clocks go back, Tai Chi runs that morning, and it is correctly `-05:00`
while the Tuesday before it is also `-05:00` and a Sunday in July is `-04:00`.
The offset is read for the **target** date rather than today's, so a class the
far side of a clock change is still stated correctly. Checked at 26,352 hourly
instants across a year: no date in the past, none more than a week ahead.

**`eventSchedule` stays.** It is the honest description of a class that runs
every week, schema.org provides it for exactly that, and anything reading the
page learns the pattern rather than one date.

**`offers.validFrom` is deliberately not set, and that suggestion will
persist.** Google's own documentation makes it conditional: it is for an offer
that is date-restricted, such as tickets going on sale later. A drop-in place
is bookable now, which is what `availability: InStock` already says, so a date
there would invent a restriction that does not exist. **Do not add one to
silence the warning.**

```bash
node scripts/audit-class-schedule.js http://localhost:3000
node scripts/audit-class-schedule.js https://www.curatehealth.ca
```

**That check did not exist, which is why this lasted nine days.** Every other
kind of markup on this site has one. It holds the Events to Google's required
fields, reports its recommended ones without failing, and then does the thing
no source review can: it reads the date against the clock, fails a date in the
past or more than a week out, and fails a day or time the markup and the page
disagree about. Run against production before the fix it reported all three
missing `startDate`, which is exactly what Google said.

**The render baseline normalises these two dates out.** They move every week,
so left in, `/classes` would report a change on every comparison for ever.
Only on an `Event`: `datePublished` and `dateModified` on a `BlogPosting` are
stored values and are still compared.

**Google's Rich Results Test is behind a reCAPTCHA**, so it is not something
to drive from here. It wants a public URL anyway, so it is worth running on
`/classes` once this deploys, which is also when Search Console will recrawl.

**A dev server renders `/about/our-team` with every card twice.** Worth knowing
before reading a baseline comparison: 28 team links against production's 14,
which looks exactly like a regression and is a `next dev` artifact. A
production build serves 14, same as production. **Compare a build, not `next
dev`**, which the CH-118 note already says for a different reason.

#### A CLASS DOES NOT RUN EVERY WEEK. Corrected 2026-10-30

**The computed date above assumed a weekly rhythm, and two of the three
classes were not keeping one.** Frank caught it the day after it was written:
"some of the instructors take vacation and holidays. So what's true would be
what's on Jane's bookable site." Checked in a browser the same day:

| Class | The page said | Jane |
| --- | --- | --- |
| Outdoor Yoga Therapy | Tuesdays 6:00 PM | Tue 3 Nov, correct |
| Outdoor Pilates | Wednesdays 9:00 AM | nothing before **Wed 2 Dec** |
| Tai Chi | Sundays 9:00 AM | moved to Dr. Gabriele's profile |

So `/classes` was telling a visitor Pilates ran four weeks before it did. That
is worse than the markup fault it came with, because it is on the page a
reader sees.

**`resumesOn` on each class is the fix**, a date meaning "not before this".
`nextOccurrence` searches forward from it rather than from today, so the class
keeps its own weekday and simply cannot land inside the break. The page prints
"Back on Wednesday, December 2" where it would print "Wednesday", and the
markup publishes that same date.

**It is not `isActive`, and the difference is the point.** Switching a class
off takes it out of the page, the sitemap, llms.txt and search, so somebody
looking for Pilates in November finds nothing and learns nothing.
A break keeps the class findable and answers the question they actually have.
Use the switch for "not running, no date"; use this for a known return.

**A resume date already past is ignored**, so a break nobody cleared stops
holding the class on a date behind us. And the "today's class counts until it
starts" rule is not applied on a resume date itself, because that date is a
statement about a day rather than a minute.

**The floor date is read at noon Toronto, never midnight.**
`new Date("2026-12-01")` is midnight UTC, which is 7:00 PM on 30 November in
Toronto, so a class resuming on a Tuesday would have been searched from the
Monday evening and could land a day early.

**The stored date is 2026-12-01, not the 2nd**, because December is what Frank
said. The Wednesday is derived, so it stays right if the day ever changes.

**`audit-class-schedule.js` no longer fails a date more than a week out.** It
requires the page to print that date instead, which is a stronger check than
the one it replaces: the far date and the line a reader sees are now compared
rather than one of them being suppressed.

```bash
node scripts/apply-class-corrections.js          # dry run
node scripts/apply-class-corrections.js --apply
```

Applied in transaction `1OGjlpH01s2XPeiMEWWpV5`, after
`sanity-backup-2026-10-30-before-class-corrections-documents.tar.gz`.

**TAI CHI MOVED IN JANE and the old link was dead.** It was
`#/discipline/22/treatment/112`, which now bounces to Jane's front page, so
anybody clicking Book from this page landed nowhere useful. Frank gave the new
one: `#/staff_member/7/treatment/112`, on Dr. Gabriele's own profile. Read
back in a browser on 2026-10-30, it is "Tai Chi with Dr. Gabriele", 50
minutes, $30.00, under Recovery Sanctuary, which agrees with the site.

**That also closes half of the CH-107 note about Jane selling 60 minutes.**
Tai Chi is 50 in Jane now. Yoga was not re-checked.

**Jane's availability feed cannot be read from the server.** It answers 403 to
a plain request and only serves a real browser, so a page that pulls the real
dates needs official API access from Jane rather than a workaround. **Do not
spoof a browser to get round it.** Until then, `resumesOn` is a fact somebody
types in, with the same standing warning as the rest of this section: nothing
notices on its own when a class moves in Jane.

**Tai Chi runs twice a week, Fridays at noon and Sundays at nine.** Frank,
2026-10-31, and read off Jane's own booking labels the same day: the
aria-label on each opening says "9:00 AM EST on Sunday November 1" and "12:00
PM EST on Friday November 6". The schedule had only ever said Sunday.

**`moreSessions`, "Also runs on" in the Studio, is how a class meets more than
once.** Each extra session is a day and a start time; the length, teacher and
booking link are the class's own, so a second session cannot claim different
ones. The page lists every session in week order, Monday first, which is how a
person says it: "Friday, 12:00 PM and Sunday, 9:00 AM".

**One class is one Event, not one per session.** Two Event nodes for one class
would put one thing on the page twice and hand Google two entities to
reconcile. So `startDate` is whichever session comes next, from
`soonestOccurrence`, and the whole week goes in `eventSchedule` as an array of
Schedules. **A class with one session keeps a single Schedule object**, not an
array of one, so Yoga's and Pilates' markup is byte for byte what it was.

**`audit-class-schedule.js` reads the array.** Read as one object, an array has
no `byDay` of its own and every check below it would have skipped itself and
passed. It now requires the computed date to be one of the listed sessions, and
every session's day and time to be on the page.

#### Jane's Recovery Sanctuary, as rebuilt by Frank. Read 2026-10-31

Every "Show more Sessions" opened, from `#/recovery-sanctuary`:

| Jane | Treatment |
| --- | --- |
| 42 | Flowpresso |
| 80 | Yoga Class with Rooj |
| 115 | Private Yoga Session with Rooj |
| 78 | Mat Pilates Class with Claire |
| 118 | Private Pilates Session with Claire |
| 119 | Tai Chi Class with Dr. David Gabriele |
| 113 | Private Tai Chi Session |
| 81, 120, 121, 122 | Cold Plunge & Sauna, individual and groups of 2, 3 and 4 |

**Every treatment page already pointed at a live entry except Tai Chi**, whose
link was 112. **112 is dead**: it bounces to Jane's front page, so both the Tai
Chi page and `/classes` were sending Book to nowhere. Both go to 119 now, live
since the data change, without waiting for any merge.

**The `/classes` Tai Chi override is gone, so the link lives in one place.** Yoga
and Pilates already fell back to their treatment page's link; Tai Chi kept its
own only because it had no treatment page when CH-107 was built. Two copies is
how the two came to disagree.

**The private sessions, 115, 118 and 113, have no page on this site** and are
not linked from one. The Outdoor Pilates page mentions one-on-one sessions in
its copy but has one Book button, for the class. Frank's call whether that
changes.

**Both classes Jane used to sell at 60 minutes are 50 now**, Yoga at 80 and Tai
Chi at 119, which closes the note under the 50-minute change above.

**`apply-class-corrections.js` would have put the dead link back.** It wrote
staff_member 7 treatment 112 on 2026-10-30, and a re-run after today would have
restored it over the fallback. That entry is removed from the script.

```bash
node scripts/apply-tai-chi-and-share-copy.js          # dry run
node scripts/apply-tai-chi-and-share-copy.js --apply
```

Transaction `s2fj2CZdVJzjA5WLfJKUk9`, after
`sanity-backup-2026-10-31-before-tai-chi-and-share-copy-documents.tar.gz`.

#### The share card sweep, Frank's decisions. 2026-10-31

From the sweep of all 56 cards. **Applied in his words exactly**, in the same
transaction:

| Page | Field | Now |
| --- | --- | --- |
| Homepage | `homePageTitle`, which is the search title, share title and Twitter title at once | Health, Curated for You \| Curate Health |
| /products | share title | Fitted by a Practitioner, Custom and Curated Just For You. |
| /about/mission-and-values | share description | Evidence-based, interdisciplinary care. The thinking behind how Curate Health works. |
| /classes | share description | Yoga, Pilates and Tai Chi outdoors in Midtown Toronto. Small groups with no term to commit to. |

**Declined, so unchanged:** the homepage description and the Our Story
description both stay as they were. **Do not re-propose either.**

**The cafe card went through a round.** His first line could be read as the
cafe using plastic takeout containers, and the page never mentions takeout
containers, so it was held. His second, 2026-11-01: "Local, seasonal
ingredients, with no refined sugars or industrial seed oils, and a
microplastic-conscious kitchen." The "a" is added; he wrote "and
microplastic-conscious kitchen". It stands on the page's own line about keeping
plastic out of preparation and storage, and on his B Corp facts.

**Every proposal he did not answer is accepted**, his words on 2026-11-01, and
applied in transaction `bPVZl1wMwlnlOqhL5xwB9G`:

| Page | Share title now |
| --- | --- |
| Chiropractic | Chiropractic That Treats More Than the Sore Spot |
| /about | A Health and Wellness Destination in Midtown Toronto |
| Fitness Training | Training With a Clinician as Your Coach |
| Tai Chi | Tai Chi, Taught Slowly and Properly |
| Outdoor Yoga | Yoga Therapy in the Open Air |
| Mission and Values | What We Will Not Compromise On |
| /classes | Classes in the Recovery Sanctuary |

**One proposal went in narrower than proposed, and it was my error.** The Curate
Lifestyle Program description I drafted said the program was "for reversing the
drivers of chronic disease", an outcome claim about a medical program. A
blanket approval of copy is not the practitioner sign-off the content rules
require for one, so it went in as what the program is and who runs it: "A
physician-led lifestyle medicine program with Dr. Eric Leong at Curate Health
in Midtown Toronto." It replaced the 24 character placeholder in the search
description too, since both held it and the house shape is that they match.
**Dr. Leong can widen it.**

**The sweep is closed.** Nothing from it is outstanding.

#### Private session buttons. 2026-11-01

Yoga, Pilates and Tai Chi each have a one-on-one session in Jane as well as a
class, and their pages had one button, for the class. Frank asked for a second.

`privateSessionUrl` on the treatment, "Private session booking URL" in the
Studio. Filled in, a button reading **"Book a Private Session"** appears beside
the main one at the foot of the page; empty, there is one button, as before.
Every other treatment has it empty.

**It is the primary's inverse, outlined where that one is filled**, so the
class stays the obvious first choice. Colours are spelled out at the call site:
the `outline` variant in `components/ui/button.tsx` is dark green on dark green
in this theme, see the note under CH-108. Side by side from `md`, stacked on a
phone, no horizontal overflow at 375.

**The label is in code, not the Studio**, like every navigation label on the
site, since it reads the same on all three.

| Page | Jane |
| --- | --- |
| Outdoor Yoga Therapy | 115, Private Yoga Session with Rooj, $95 |
| Outdoor Pilates | 118, Private Pilates Session with Claire, $175 |
| Tai Chi | 113, Private Tai Chi Session with Dr. Dave Gabriele |

Each was opened in Jane and read back as that session before it was written.
Both buttons are janeapp.com links, so CH-113's `book_now` counts either.

**Private Pilates has openings while the class is paused**, read the same day.
Worth knowing: through December the second button is the only bookable Pilates
on that page.

**Until the code deploys, the Studio shows "Unknown field" on those three
treatments. Do not press Remove field**: it deletes the link.

#### The product pages stay Products. Settled 2026-11-01

Search Console reported "Either offers, review, or aggregateRating should be
specified", critical, under Product snippets, on all five product pages.

**They were switched to Service for a day and Frank put them back, on the
facts.** The reasoning for Service was that every product page ends on booking
a consultation. His correction: "Not every product needs a consult. For
instance, some people might walk in to buy certain supplements or compression
stockings." Something bought over the counter is a Product. **Do not propose
Service again.**

**THE SEARCH CONSOLE ERROR STAYS, AND THAT IS ACCEPTED.** Google will not show a
product result without a price, a review or a rating, and this site can
honestly give none: pricing lives in Jane and the pages show none, ratings are
banned under CH-008, and there are no reviews. **It costs no ranking and no AI
visibility**: an incomplete label only makes a page ineligible for the one
special result, it does not demote it, and the answer engines read the page's
words rather than its labels. That was put to Frank before he chose. **Do not
press Validate fix on that notice, and do not report it as open work.** The one
way to clear it as a Product would be printing a price on the page, which is a
scope decision, not a markup one.

**The neighbourhoods are on each product as well as on the clinic.** Frank asked
that the areas served stay listed. The clinic node on every page already carries
all eleven; each Product now states them too. schema.org gives a Product no
`areaServed`, and an Offer would need a price, so it is `audience` with
`geographicArea`, reading the one `SERVICE_AREA` list every other node reads.

**Two things the original comment claimed were wrong, and both are gone.** It
said the markup fed Google Business Profile's products field; those are entered
in the Business Profile by hand, by the agency. And it published
`category: "Medical device"` on all five, wrong for the supplements, so there is
no category now.

#### "Duplicate without user-selected canonical". 2026-11-01

Search Console's new reason for not indexing some pages. **The label means the
pages it names carry no canonical tag**, and every sitemap page has one, so the
candidates are the pages outside it. Checked on production:

| Address | Was |
| --- | --- |
| `/search`, every `?q=` | 200, no canonical, no robots directive, the homepage's title |
| `/coming-soon` | 200, no canonical, no robots directive, the homepage's title |
| `/login`, `/studio` | blocked in robots.txt, `/studio` also noindex |
| the 404 | noindex |

**Every `/search?q=` a crawler found was another page under the homepage's
title**, and internal search results are the case Google's own guidelines name
for keeping out of the index. Both routes are `noindex, follow` now through the
same arm of `buildPageMetadata` the 404 uses, with titles of their own.

**THAT GUESS WAS WRONG.** Frank read the report on 2026-11-01: the one address
in it is **`/services/mental-health`**, last crawled **2026-06-20**. That old
category page has 301'd to `/services` since the restructure; in June it was a
live page, and every page on the site lacked a canonical until CH-003 on
2026-09-11. **Nothing to fix in the site**: the report reflects a June crawl, and
the URL leaves the category on Google's next visit. The noindex on `/search` and
`/coming-soon` stays, because Google's guidelines say internal search results
should be noindex. It just was not the cause. **Read the report's own addresses
before naming a cause**, which this paragraph used to say and then did not do.

**The other two reasons in that report are not faults either**, read the same
day:

- **Page with redirect, 7.** `http://` and apex variants forwarding to
  `https://www.`, and old addresses forwarding to new ones. That list is
  supposed to exist. **Do not validate it and do not report it as a defect.**
- **Crawled, currently not indexed, 12.** Seven are old addresses that now
  forward correctly, and two are not pages at all, `/icon` and a font file.
  **Four are real pages**: `/services/physiotherapy` (last crawled 2026-09-17),
  `/products/custom-foot-orthotics` (07-27),
  `/services/recovery-sanctuary/outdoor-yoga-therapy` (06-15) and `/blog`
  (02-20). Each answers 200 with its own canonical and its current title.
  Google read them before most of this project's work and has not been back.
  **The lever is URL Inspection, Request indexing**, page by page, which needs
  Frank's login.

##### `nextOccurrence` took /classes down on Vercel, and now it cannot

**The first version could throw, and a local build could not show it.** An
unusable value reached `Date.UTC`, `toISOString` raised "Invalid time value",
and **the prerender of the whole page failed with it**:

```
Error occurred prerendering page "/classes"
RangeError: Invalid time value
```

`npm run build` passed on this machine, the page rendered correctly in a
browser, and all 13 checks passed. The only thing that showed it was the
deployment.

**The local build looked clean partly because the output was filtered.**
`npm run build 2>&1 | grep -iE 'Compiled successfully|error'` prints the
success line from the compile step and hides a failure in the prerender step
after it, and the exit code read through that pipe is grep's. **Redirect the
build to a file and read `$?`**, which is the same lesson the
`audit-seo-fields.js` note already records.

**The environment difference was never reproduced.** Same Node 24, same full
ICU, same result under `TZ=UTC`, and the stored day and time are clean. That
is worth stating plainly rather than implying a diagnosis: what is fixed is
the fragility, not an identified trigger.

**So it refuses instead.** `nextOccurrence` returns **null** for an unknown
day, an unusable time, an invalid `now` or any part that comes back NaN, and
`torontoOffset` and `torontoParts` guard an invalid Date before calling
`formatToParts`, which throws the same RangeError and is hard to tell from
`toISOString` in a minified stack. Both callers already had somewhere sensible
to go: the markup leaves the class out, and the page prints its weekday.

**The page was also missing the gate the markup had.** The Event builder
checked `isDayName` before computing; the page checked only that `dayOfWeek`
was truthy. The same asymmetry is the reason the markup could render while the
page died.

**Ten cases in `test-class-dates.ts` now assert it never throws**, and the
contract is "never throws", not "always refuses": an unusable day or time has
no answer and returns null, while an unusable resume date simply means the
break is ignored and the class runs normally. Both are correct, so both pass.

### CH-029, the heavy PNGs. Done 2026-10-24

49 opaque PNGs became JPEGs. **307 MB to 25 MB**, and the referenced PNG
weight on the whole site went from 489 MB to 190 MB.

**The measurable win is the cold request, not the bytes a visitor gets.**
`sizes` already meant a browser was served a resized copy, which is why this
sat as low priority. What it did not fix is what the resizer has to fetch
first: on a cold request Next pulled the whole 33 MB yoga hero from Sanity
before it could make a 280px thumbnail. Measured on `/classes`, that image
went from **4.4 seconds to 0.35**, and the slot no longer sits blank.

**`metadata.isOpaque` is the test, never `hasAlpha`.** Nearly every PNG here
carries an alpha channel and almost none of them use it, so `hasAlpha` would
have excluded all 49. `isOpaque` is computed from the pixels.

**A genuinely transparent PNG is never converted**, and 26 are not. JPEG has
no transparency, so converting one fills it with a flat colour: that would
put a white box behind the five product cutouts, the B Corp mark in the
footer and the white logo on the blog byline. Checked in a browser after the
run, all of them still render correctly.

**Sanity did the conversion, not a canvas.** Every other image job here went
through a canvas in the browser because there is no image library. This one
did not need it: the asset CDN already renders `?w=2600&fm=jpg&q=90`, which
is the same pipeline that serves every resized image on the site, so
fetching that and uploading it adds no new renderer. 2600px because nothing
paints wider than 1920.

**References are rewritten by deep search.** An asset id turns up in a hero,
a section image, an seo share image, a product banner and inside portable
text. Every document referencing one is walked whole and every occurrence
swapped, the same reasoning as `audit-booking-links.js`.

```bash
node scripts/convert-heavy-pngs.js              # dry run, lists both groups
node scripts/convert-heavy-pngs.js --apply
```

**`--limit=0` means no limit, not none.** Worth knowing before re-running it:
the flag is parsed with `|| 0`, so `--limit=0` falls through to the whole
set.

Verified with `audit-render-baseline.js`: of 59 addresses, only `images`,
`ogImage` and `jsonLd` changed, which are the three places an asset URL
appears. No title, description, canonical, heading, alt text, link or word
on any page moved. All 9 checks pass, on a local build and against
production.

**The 151 MB PNG is still there**, `ambitious-studio-rick-barrett-...png` at
5142x7709, because it genuinely uses transparency. It is the largest single
asset in the library by a wide margin and wants looking at on its own terms:
either it does not need to be that size, or its transparency is incidental
and it can be flattened.

### The Tai Chi page, built 2026-10-24

`/services/recovery-sanctuary/tai-chi`, from Frank's handoff. Built as it
specifies, by duplicating Outdoor Yoga Therapy and swapping the content, so no
component is new. Linked from the Recovery Sanctuary hub automatically and from
`/classes`, whose Tai Chi row now points at it.

**Two things the handoff asks for are not built, and both are his own later
rules.** A "Last reviewed" date, CH-111. A breadcrumb trail, CH-009. Worth
saying if that handoff is ever used as a template again: it predates both.

**The alt text departs from the handoff on two of three**, because the handoff
was written before the photographs existed and describes different pictures.
Alt describes the photograph, CH-028.

**The hero is baked, the section photograph is not, and the difference is the
component.** `TREATMENT_BY_SLUG_QUERY` projects `imageSource` and
`AlternatingSections` runs it through `SanityImage`, so a Studio crop on a
section image works. `TreatmentHeroSection` is still plain `next/image` and
ignores one. **That is the one slot on a treatment page where cropping in the
Studio does nothing**, so a hero has to be cropped before upload. Worth fixing;
it is a shared component on eighteen live pages.

**Centring a subject: measure it, and not on a grid.** Frank asked for his face
at the exact centre of the call to action. A percentage grid drawn over the
full frame read 52.5% across and 28% down; a trial crop with crosshairs on it
showed 47.65% and 33.6%. A grid is hard to read against a busy photograph, and
a crosshair on the thing itself is not. Once the subject is centred in the file
it stays centred at every viewport size, because `object-cover` crops
symmetrically.

```bash
node scripts/apply-tai-chi-page.js      # dry run, prints every word
node scripts/fix-tai-chi-photos.js      # the two photograph corrections
```

**Dr. Gabriele's credentials stay at two.** The handoff asks for "Tai Chi
Instructor" on his card. It would change five pages to repeat what the Why
section already says better, and would put a teaching role in `hasCredential`,
which search engines read as a list of regulated designations. Put to Frank on
2026-10-24 and he took the recommendation.

### Every link bar on the site is one component. 2026-10-26

`components/shared/hover-link.tsx` draws all nine: the five on the home page,
the two that cross-link /services and /our-programs, the one under the Program
Timeline, and the one on /about/b-corp. `hover-link-variation.tsx` is deleted.

**It was two components for one design, and they had drifted.** The variation
carried `text-lg` at 18px where the original inherits 16px. Frank caught it by
asking whether the bars matched "More About Us", then asked for every bar on
the site to match. Measured across all nine afterwards: 16px, weight 400,
italic, Poppins, `py-5`, right aligned, `w-5` chevron.

**`tone` is the only difference left and it is a real one.** `dark`, the
default, has no background and white text, for a bar on the dark green.
`light` has platinum behind it with dark green text and hairline, for a bar on
a white or platinum section, where white text would vanish. Both fill sage on
hover and turn their text white, so the hover is one behaviour either way.
`textColor` still overrides the tone's colour, which is what the cafe section
on the home page uses to go black.

**The anchor is a block in both tones now**, which fixed a latent version of
the CH-107 bug: `next/link` renders an inline `<a>`, and neither `w-full` nor a
background applies to an inline box. The Program Timeline bar painted nothing
at all for that reason until 2026-09-20. The home page bars survived only
because they had no background to lose.

**Nothing moved.** `audit-render-baseline.js` across 60 addresses reports no
change, and the bars were measured directly before and after, since the
baseline records content rather than the classes on a link.

### ISR Writes hit 100% of the free tier. Fixed 2026-10-26

Vercel warned that the team had used all 200,000 included ISR Writes. The
cause was `sanityFetch`, whose default was `revalidate: 60`: every page
re-rendered at most once a minute whenever anybody asked for it, and **every
re-render is a write**. At 56 pages that is up to 80,000 a day. Crawlers and
the audit scripts in this repo are enough to hold it near that ceiling on
their own, so prefer `http://localhost:3001` for routine audit runs and keep
production runs for before a merge.

**The minute never bought freshness.** The webhook at `app/api/revalidate`
purges a document's pages on publish, so a page is already correct within
seconds. The window only bounds how stale things get **if that webhook
silently stops firing**, which is the question `SEARCH_REVALIDATE_SECONDS`
answers, so `PAGE_REVALIDATE_SECONDS` gets the same answer: 3600.

**Raising it needed the webhook to cover site-wide documents, which it did
not.** `pathsForDocument` returns nothing for `siteSettings`, deliberately,
because those change every page at once and IndexNow asks sites not to
resubmit everything. Nothing called `revalidatePath` for them either, so the
navigation, the footer, the address and the hours were kept fresh purely by
the 60 second window. `SITE_WIDE_TYPES` in `lib/indexnow.ts` now names them
and the route calls `revalidatePath("/", "layout")`, which purges every page
under the root layout. **Do not shorten the window back without checking that
is still in place.**

### The Studio's SEO fields, and the audit that already existed

`node scripts/audit-seo-fields.js` reads the dataset and reports any page
whose SEO fields an editor would find blank. **It has existed since #216.** It
was nearly destroyed on 2026-10-26 by being rewritten from scratch under the
same name, which `git status` caught only because the file showed as modified
rather than added. The original is better: it checks alt text on both share
images too, and takes `--all`. **Check whether a script exists before writing
one.**

**It answers a question `audit-metadata.js` cannot.** That one reads rendered
pages, so it sees what `buildPageMetadata` produced, and that fills in for an
empty record: a page with nothing typed into it still serves a title, a
description and usually a share image. The output is fine and the Studio is
blank. Frank found exactly this across pages built over several weeks on
2026-10-26: "You should have been taking care of this when you created the
pages."

**Six documents report a missing share image and all six are deliberate**, so
read that line as a list rather than a fault. /about, /products, /blog, both
posts and /classes default the card to a photograph the page already shows,
which is what the every-page rule asks for: nobody has to remember to pick one
and it cannot drift from the page. /about's field was *cleared* on 2026-10-12
for precisely that. /classes falls back to the Recovery Sanctuary's hero,
where every class runs.

**Its closing note was stale and is corrected.** It said nothing rendered
`socialMeta`, which stopped being true when `SEO_QUERY` grew those fields:
`buildPageMetadata` reads `socialMeta.title` for `og:title` and
`twitter:title`, falling back to `pageTitle`. Filling them is worth doing.

**A script that writes a whole document deletes any field it does not spell.**
`apply-bcorp-page.js` uses `createOrReplace`, so it would have wiped the two
share images Frank chose in the Studio, with nothing to say it had. It reads
them back and carries them through now, proven by a re-run. The same trap took
the alt text on the listening photograph a day earlier.

### Every route segment needs its own layout. 2026-10-26

**`/classes` shipped with no header and no footer**, so no sidebar trigger, no
home link and no Book Now, on a page that had been live since CH-107. Frank
found it. Production confirmed it before the fix: `/classes` had zero of
either and `/cafe` had both.

**The root layout deliberately does not wrap the site in `Layout`**, because
/studio, /coming-soon and /login must not carry the marketing header. Each
section opts in with its own `layout.tsx` instead, which makes forgetting one
silent: the page renders, every audit passes, and the only thing missing is
the thing every other page has.

**No audit catches it**, which is why it survived. `audit-orphans.js` crawls
links and the page still had links; the metadata, alt text and content rule
checks never look at the chrome. Worth knowing when the next route is built:
the layout is part of the every-page rule even though nothing enforces it.

### The sidebar and the About menu list the same six pages in the same order

They had drifted: `SITE_SETTINGS_QUERY`, which the sidebar and footer read,
had Pillars of Health last, while `ABOUT_INDEX_QUERY`, which the About band
and the hub read, had it fourth. Frank asked on 2026-10-26 for the sidebar to
match. **Two hand-built arrays describe one menu, so check both when a page is
added under /about**; adding the B Corp page a day earlier had put it in
different positions in each.

### SectionIntro runs to the container edge. 2026-10-26

The band was `mr-auto max-w-[70ch]`. Frank took the measure off for **every**
section after seeing it stop short of the right padding on /classes, so
/about, /services, /products and /classes all changed together. A full-width
line here runs to about 165 characters, which is the argument against and
which he has heard; narrow it in the one component if it ever comes back.

### A treatment subtitle is not held to the paragraph's measure. 2026-10-26

`treatment-content.tsx` wrapped the subtitle and the intro paragraph in one
`max-w-[80ch]` box, so the heading inherited a measure chosen for body prose.
80ch exists so a line of prose does not run too long to track; a centred
display heading has no such problem and reads worse broken in two.

Frank asked for the Tai Chi subtitle on one line. Measured at 1280: it needs
959px at its 30px size, the prose box was 804, and the container is 1265, so
it wrapped with 460px going spare either side. The `max-w-[80ch]` moved onto
the paragraph alone.

**Two pages change, and only two.** Tai Chi and Flowpresso are the only
treatment subtitles long enough to have overflowed 80ch; both are one line now,
measured. Every other subtitle already fitted and is untouched.

**Nothing changes on a phone.** The container there is 311px, far inside 80ch,
so that cap never bound. Tai Chi is three lines at 375px before and after, with
no horizontal overflow.

### The copy backlog, cleared 2026-10-24

23 of the September decisions applied, by `scripts/apply-decision-backlog.js`.
**The largest single fix: four product banner photographs carried one
description between them**, a sentence about a professional with a tablet that
describes none of the four.

**`scripts/locate-decisions.js` is how each one was found.** It walks every
string in every published document and reports the field closest to the text he
chose, rather than a list of field names written from memory. Its first
similarity measure divided by the shorter string, so the province code "ON"
scored 1.00 against a whole paragraph and won every time. It compares runs of
five consecutive words now, and ignores any field shorter than a third of the
text.

**Five are held, each overtaken by something he decided later**, which is the
point of the pass rather than an exception to it:

| | |
| --- | --- |
| a01, a02 | the live alt text was written from the photographs on 2026-10-11 and is more accurate |
| s01 | live is the wording he chose from three options on 2026-10-12 |
| s02 | September says "RP (Qualifying)"; on 2026-10-12 he dropped "(Qualifying)" |
| c19 | live is the wording **he** wrote on 2026-10-12, after this claim was raised as a clinical one |
| c16 | one line inside a multi-part FAQ answer, so it needs a block-level edit |

**A share title that names the brand no longer collects it twice.** "Health
Notes From the Curate Health Team" became "... Team | Curate Health", which is
CH-006 somewhere new. `stripBrand` cannot help: it strips a **trailing** brand
and this one sits in the middle. `buildPageMetadata` now leaves a share title
alone when it already names the brand.

### CH-108 Cafe menu as HTML. Built 2026-10-18

`/cafe/menu`, 10 sections and 27 items, every name, size, price and ingredient
line as text in the HTML. The PDF is still on `/cafe` for printing, as the
second button rather than the only one.

The menu lives in a `cafeMenu` document, one document rather than one per item:
thirty documents would be thirty things to open to change a price, and thirty
slugs for pages nobody wants.

**The markup is a `Menu` entity, not a link to a file.** `hasMenu` on the cafe
entity points at `#menu` on the new page, and that node points back with
`provider`, so the two are one business. Sections become `MenuSection` and items
`MenuItem`, which is what lets an answer engine quote one drink rather than the
whole list. `hasMenu` rather than `menu`, which schema.org marks superseded by
it; the PDF url is still what it carries while the page has no items on it.

**Prices are in the markup here, unlike the product pages.** Those carry
`Product` with no `Offer` on purpose, because pricing for them lives in Jane and
the site cannot show it. The menu is the opposite: the prices are printed on the
page, so leaving them out would describe the page less accurately than putting
them in. Markup describes what the page shows.

**One gate in four places.** The route 404s, the sitemap omits the URL, llms.txt
omits the line and `/cafe` hides the link, all on the same condition: the
document has at least one section with items. So the four cannot disagree, and
`/cafe` can never link to a page that is not there.

`cafeMenu` is in `pathsForDocument` and in both `INDEX_DOCS_QUERY` copies, so
publishing it tells Bing and site search finds it. Checked: "Zawadi", "hojicha"
and "Maple Almond" each return `/cafe/menu`.

**The hero defaults to the cafe page's own photograph**, and so does the share
card, so neither needed choosing. No breadcrumb trail, per the blog-posts-only
rule from 2026-09-20.

#### Where the content came from, and the four readings in it

Two sources, both Frank's: the menu PDF `/cafe` was linking to, and the "New
recipes" Google Doc, which is **newer** and is the master for what the kitchen
makes.

**The Maple Almond bar does not use its printed line, and this is the reason
the ingredient field says it is allergen information.** The bar was sold as
"Almond & Walnut" and the PDF's ingredients for it read "almonds, dates, maple
syrup, cinnamon, cacao powder, vanilla extract, salt". That omits **walnut**, a
tree nut named in the item's own title, omits the goji berries and lemon zest,
and lists cacao powder, which belongs to the Chocolate Hazelnut bar. The recipe
doc has the real list and that is what went in, the walnut included. Frank
renamed it **Maple Almond** on 2026-10-16 and confirmed **no honey** in it,
which the recipe agrees with. Honey stays in the drinks that have it. The
recipe calls the topping a brittle; he corrected that on 2026-10-18, "it is
not a brittle, it is just a maple walnut topping", so the line ends "with a
maple walnut topping".

The PDF sets items out in four columns with the ingredient lists in a separate
text layer, so pairing a list to its drink was a reading of the layout rather
than something the file states. **Frank settled all four on 2026-10-18**, and
the answers are in the data now rather than in a note:

- **Matcha Latte at 16oz is iced.** Everything else split on size, 12oz and
  under hot.
- **"Matchacano with Protein" and "Cold Foam (16oz)" are one item**, $14.
- **The $3 add-on is vanilla only**, and the other two flavours belong to the
  Banana Booster, which is where they went.
- **Chia Pudding is 350g.** The PDF prints 35g, an energy bar's weight for a
  $10 item, so the file is wrong there.

Three structural changes came with them.

**Specialty Protein holds both protein drinks**, under the PDF's own name for
that section. Its Protein Shakes heading is gone.

**Two items came off the menu**, on his instruction rather than by accident:
"Organic All-In-One Plant-based Protein Shake" and "Signature Protein
Milkshake with House-made Almond Milk", both 20oz at $12 and both printed on
the PDF. He cut Protein Shakes to the Banana Booster alone. Put them back if
that was not what he meant.

**"Matchacano" is gone as a name, and is not coming back.** He said the
matchacano and the ceremonial matcha "are the same, we should just pick one",
asked which, and confirmed the answer: "let's keep ceremonial matcha
consistent, no matchacano". The reasoning, so it is not reopened: Ceremonial
Matcha is the term people search and is already the first thing in that item's
own ingredient line, while "matchacano" is a coined word with no search behind
it that reads as a typo of americano. **Renamed, not deleted**, so neither
preparation left the menu: the plain 6oz is under Hot and the 16oz with
protein is under Specialty Protein.

**A section has two optional lines and they sit in different places.** `note`
goes on the heading row, right aligned, where it lands in the price column:
that is "$13 for 3" on Energy Bars. `footnote` goes under the items, which is
where the smoothie add-on belongs. Frank, 2026-10-18: it "should be at the
bottom of smoothie section". Both are italic, and the markup joins whichever
are set into that MenuSection's `description`.

**The standing note lost a negative margin that was dragging it over the
prose.** It carried `-mt-10` from when it sat in its own section below the
intro band and had to be pulled up against it. Once the intro moved into the
heading section the margin had nothing to pull against and overlapped the
paragraph above, which is what his screenshot showed. Delete a block's
positioning when you move the block.

**The back link needs its own top padding now.** The sections lost their
bottom margin when the grid took over the spacing, so the link sat tight
against the last one. It is `pt-16 md:pt-20`, matching the grid's row gap.

**A section note sits on the heading row, right aligned and italic.** Italic
so an add-on does not read as an item you order on its own, "add on should be
in italics and not look like an actual item", and right aligned because "$13
for 3" belongs in the price column: it "should be on the right (right
aligned), where all the prices are lined up already". Measured, the note and
the prices below it both end at 1501px. It wraps below the heading and returns
to the left on a phone, where a right-aligned sentence on its own line reads
as a mistake. The note is that MenuSection's `description` in the markup.

**Section headings hold one line.** The heading is `shrink-0` so the note on
the right gives way first. Not `whitespace-nowrap`, which overflows the column
rather than wrapping, and wrapping is the behaviour Frank allowed for: "unless
adaptive settings need to split it to 2 for any reason". Measured at 1680,
1280 and 375, every heading is one line today, the widest being "Kombucha on
Tap" at 211px in a 311px phone container.

**/cafe has one way into the menu, a band under the last alternating section and above "Visit the cafe".**
`components/layout/cafe-page/cafe-menu-band.tsx`, chosen by Frank on
2026-10-18 from three drafts: dark green filling sage on hover, the whole
section a single link because he asked for "the entire section being a
clickable button". White on sage is the house hover, the same as the bar under
the Program Timeline, and the resting state is the high contrast one.

**"Visit the cafe" is the hours block, not the band at the foot of the page.**
The band sat below the hours for a round because the first reading of "before
the Visit the cafe section" took that heading for the CTA band. `CafeHours`
carries it. Measured after the fix: the chia pudding section at y 4887, the
band at 5555, Visit the cafe at 5903, the CTA band at 6631.

**It says "Cafe menu" and then "Read the full menu" with an arrow, and that
is the whole of it.** His words: "I like the simplicity ... keeps it simple
for the eye to find." **Those two strings are in the code, not the Studio.**
They are a link label rather than editorial copy, like every other navigation
label on the site. A first version read the deleted card's Studio fields and
so published its old paragraph here, which is the opposite of what he asked
for.

**It replaced both of the other menu calls to action.** The "What we're
serving today" card is deleted, and the PDF download button with it. The band
reads that card's own Studio fields, `cafePage.menuDownloadSection.headline`
and `.description`, so the copy stayed editable and no new field was needed.
The PDF itself is untouched in Sanity and is now linked from nowhere.

**The section with the chia pudding and the cheesecake went through three
names.** "Desserts" he rejected, "this gives the impression unhealthy. These
are protein packed, so should be able to eat for breakfast, lunch or dinner".
"Jars" he rejected too. **"Fuel Foods" is his and is the better answer than
either of mine**: it says what the food is for rather than what it is served
in, which is the point he was making, and somebody might actually search it.

**Three more changes the same day.** Cranberry kombucha came off and **Violet
Lemongrass** replaced it. Two muffins and a no-bake cheesecake went on, from
the recipe doc rather than the PDF, which carries none of the three: **Banana
Zucchini Protein Muffin** and **Double Dark Chocolate Protein Muffin** at 69g
and $6, and **No-Bake Cheesecake** in a 69g jar at $15. The prices are Frank's,
since neither source has one. Their ingredient lines are the recipes reduced to
a menu line with every allergen kept: walnut, egg, hemp and oats in the
muffins, cashew in the cheesecake.
```bash
node scripts/apply-cafe-menu.js           # dry run, prints the whole menu
node scripts/apply-cafe-menu.js --apply
```

The script checks the copy against the content rules before it will write, and
against the audits' own title and description limits, so a failure shows up
before the mutation rather than after the build. Applied in transaction
`b293KmNbo0z5K9Rnfg9Yi3`, after
`sanity-backup-2026-10-18-before-cafe-menu-documents.tar.gz`.

**`audit-seo-complete.js` passes 9 of 9 with the page in.**

#### Frank's pass, 2026-10-18

**The first two paragraphs of the intro are his**, and they are one paragraph
of his split at his own sentence break: the first becomes the hero's standing
line, the second the band. At 250 characters the whole thing ran to four lines
over the photograph. Not a word is altered. The third paragraph is the
allergen line and is mine.

**The draft his replaced opened on "cooked without industrial seed oils and
sweetened with maple syrup, honey or dates rather than refined sugar".** That
claim is off the page because he took it out, not by oversight. Do not put it
back without asking him.

The standing note is his too: "vessel" rather than "mug", and food as well as
beverages. It is **two lines**, as he wrote them, because they are two
separate offers rather than one sentence, and it is pulled up against the
intro band with a negative margin. SectionIntro ends on `py-24`, so the note
sat 96px clear of the paragraph it belongs with and read as a section of its
own.

**"Bars are $13 for 3"** is a section note on Energy Bars, which also becomes
that MenuSection's `description` in the markup.

**The /cafe block no longer says "Save or share the menu in one tap"**, which
was written when downloading the file was all that block did. The script
matches that sentence rather than replacing the paragraph, so an editor
rewording the rest in the Studio is not silently reverted by the next run.

**Prices print whole numbers without decimals**, "as everything is whole
numbers for that reason". Only the $4.50 bars show cents. `menuPrice` in
`lib/structured-data.tsx` is exported for this, because the page and the
`Offer` in the markup both need it and two copies of the rule would eventually
disagree with each other.

**Ingredient lines stop at three quarters of the measure**, from the `sm`
breakpoint up. At full width a long one ran under the price column and the two
read as one paragraph. Not on a phone: there is no price column to clear at
375px, and three quarters of 311px took the immunity latte to five lines.

**Two columns from `xl`, which he asked for so a wide window scrolls less.**
This is not the layout he rejected twice on the prose band. There, balancing
the columns meant cutting a sentence across the gutter; a menu section is a
discrete block that moves whole or not at all.

**Two columns flowing in ROWS, not two column-shaped lists.** This is the
third attempt and the only one that satisfies both things Frank asked for,
which looked like a contradiction and were not: "preserve all drinks first
then food, like how the original pdf had it", and "both columns should have
as close to 50/50 as possible. If exact 50/50 is not achievable, make left be
the larger of the two".

A row-flow grid reads left to right and then down, which is the menu's own
order, so the six drink sections still come before the four food ones. And
because both columns hold the same number of rows and a row is as tall as its
taller cell, the columns are the same height by construction. Measured at
1390: 1969px and 1993px.

**The 24px is the last row, and it is the wrong way round.** Fuel Foods sits
left of Salads and Salads is the taller of the two, so the right column's last
section ends 24px lower. The rows are equal; only the final cells' content
differs. Not worth special-casing an order rule for 24px on a 2000px column.

**What the two earlier versions got wrong**, recorded so neither comes back.
Both dealt the sections into two lists and read down one and then the other.
A single cut point kept the order and could not balance: ten chunky sections
give ten arrangements, and the best left the right column 570px short.
Choosing a column per section balanced to 16px and scattered the menu, putting
Energy Bars among the drinks and Kombucha among the food. **Near-perfect
balance is exactly what produced the scatter.**

Rows cost some whitespace under the shorter section in each pair, about 310px
over four rows. The column version concentrated 570px of it at one column's
foot and ran 500px taller overall, so rows are less waste and less scrolling.
**Section headings hold one line.** The heading is `shrink-0` so the note on
the right gives way first. Not `whitespace-nowrap`, which overflows the column
rather than wrapping, and wrapping is the behaviour Frank allowed for: "unless
adaptive settings need to split it to 2 for any reason". Measured at 1680,
1280 and 375, every heading is one line today, the widest being "Kombucha on
Tap" at 211px in a 311px phone container.

**/cafe has one way into the menu, a band above the Visit the cafe band.**
`components/layout/cafe-page/cafe-menu-band.tsx`, chosen by Frank on
2026-10-18 from three drafts: dark green filling sage on hover, the whole
section a single link because he asked for "the entire section being a
clickable button". White on sage is the house hover, the same as the bar under
the Program Timeline, and the resting state is the high contrast one.

**It replaced both of the other menu calls to action.** The "What we're
serving today" card is deleted, and the PDF download button with it. The band
reads that card's own Studio fields, `cafePage.menuDownloadSection.headline`
and `.description`, so the copy stayed editable and no new field was needed.
The PDF itself is untouched in Sanity and is now linked from nowhere.

**The jars section is not called Desserts.** That was the first name and he
rejected it: "this gives the impression unhealthy. These are protein packed, so
should be able to eat for breakfast, lunch or dinner". The heading tells a
reader what meal the food is for, and these are not an after-dinner course. It
is **"Jars"**, which is what they literally are and carries no mealtime with
it. The cost is search: somebody looking for chia pudding finds the item, not
the heading.

**Three more changes the same day.** Cranberry kombucha came off and **Violet
Lemongrass** replaced it. Two muffins and a no-bake cheesecake went on, from
the recipe doc rather than the PDF, which carries none of the three: **Banana
Zucchini Protein Muffin** and **Double Dark Chocolate Protein Muffin** at 69g
and $6, and **No-Bake Cheesecake** in a 69g jar at $15. The prices are Frank's,
since neither source has one. Their ingredient lines are the recipes reduced to
a menu line with every allergen kept: walnut, egg, hemp and oats in the
muffins, cashew in the cheesecake.
```bash
node scripts/apply-cafe-menu.js           # dry run, prints the whole menu
node scripts/apply-cafe-menu.js --apply
```

The script checks the copy against the content rules before it will write, and
against the audits' own title and description limits, so a failure shows up
before the mutation rather than after the build. Applied in transaction
`b293KmNbo0z5K9Rnfg9Yi3`, after
`sanity-backup-2026-10-18-before-cafe-menu-documents.tar.gz`.

**`audit-seo-complete.js` passes 9 of 9 with the page in.**

#### Frank's pass, 2026-10-18

**The first two paragraphs of the intro are his**, and they are one paragraph
of his split at his own sentence break: the first becomes the hero's standing
line, the second the band. At 250 characters the whole thing ran to four lines
over the photograph. Not a word is altered. The third paragraph is the
allergen line and is mine.

**The draft his replaced opened on "cooked without industrial seed oils and
sweetened with maple syrup, honey or dates rather than refined sugar".** That
claim is off the page because he took it out, not by oversight. Do not put it
back without asking him.

The standing note is his too: "vessel" rather than "mug", and food as well as
beverages. It is **two lines**, as he wrote them, because they are two
separate offers rather than one sentence, and it is pulled up against the
intro band with a negative margin. SectionIntro ends on `py-24`, so the note
sat 96px clear of the paragraph it belongs with and read as a section of its
own.

**"Bars are $13 for 3"** is a section note on Energy Bars, which also becomes
that MenuSection's `description` in the markup.

**The /cafe block no longer says "Save or share the menu in one tap"**, which
was written when downloading the file was all that block did. The script
matches that sentence rather than replacing the paragraph, so an editor
rewording the rest in the Studio is not silently reverted by the next run.

**Prices print whole numbers without decimals**, "as everything is whole
numbers for that reason". Only the $4.50 bars show cents. `menuPrice` in
`lib/structured-data.tsx` is exported for this, because the page and the
`Offer` in the markup both need it and two copies of the rule would eventually
disagree with each other.

**Ingredient lines stop at three quarters of the measure**, from the `sm`
breakpoint up. At full width a long one ran under the price column and the two
read as one paragraph. Not on a phone: there is no price column to clear at
375px, and three quarters of 311px took the immunity latte to five lines.

**Two columns from `xl`, which he asked for so a wide window scrolls less.**
This is not the layout he rejected twice on the prose band. There, balancing
the columns meant cutting a sentence across the gutter; a menu section is a
discrete block that moves whole or not at all.

**The menu's own order is the constraint, and balance is optimised inside
it.** Frank, 2026-10-18: "Please preserve all drinks first then food, like
how the original pdf had it." So the list is cut once, and reading down the
left column and then down the right gives the menu in its own order. Of the
cuts that leave the left column at least as tall as the right, it takes the
closest to even, which is the first cut putting half or more of the height on
the left.

**That cut lands exactly on the drinks and food line**, six drink sections
left at 2090px and four food sections right at 1520px. 570px apart, which is
what the section heights allow: cutting one earlier gets within 344px and puts
the right column ahead, which breaks the other rule.

**A version in between chose a column per section rather than a cut point.**
That opens 2^n arrangements and balanced the two to 16px. It also scattered
the menu, putting Energy Bars at the foot of the drinks column and Kombucha at
the head of the food one, and that is what he rejected. Worth recording that
**near-perfect balance is what produced the scatter**: balance was never the
point on its own. Do not reintroduce it.
**A grid of two cells, not of ten.** Ten cells lays the sections out in rows
and makes every row as tall as its tallest section, which leaves holes.

The heights it estimates were read off the rendered page rather than guessed.
They only have to rank sections against each other, so one out by a few pixels
cannot change the answer; one out by half its height could.
**A section note sits on the heading row, right aligned and italic.** Italic
so an add-on does not read as an item you order on its own, "add on should be
in italics and not look like an actual item", and right aligned because "$13
for 3" belongs in the price column: it "should be on the right (right
aligned), where all the prices are lined up already". Measured, the note and
the prices below it both end at 1501px. It wraps below the heading and returns
to the left on a phone, where a right-aligned sentence on its own line reads
as a mistake. The note is that MenuSection's `description` in the markup.

**Three more changes the same day.** Cranberry kombucha came off and **Violet
Lemongrass** replaced it. Two muffins and a no-bake cheesecake went on, from
the recipe doc rather than the PDF, which carries none of the three: **Banana
Zucchini Protein Muffin** and **Double Dark Chocolate Protein Muffin** at 69g
and $6, and **No-Bake Cheesecake** in a 69g jar at $15. The prices are Frank's,
since neither source has one. Their ingredient lines are the recipes reduced to
a menu line with every allergen kept: walnut, egg, hemp and oats in the
muffins, cashew in the cheesecake.
```bash
node scripts/apply-cafe-menu.js           # dry run, prints the whole menu
node scripts/apply-cafe-menu.js --apply
```

The script checks the copy against the content rules before it will write, and
against the audits' own title and description limits, so a failure shows up
before the mutation rather than after the build. Applied in transaction
`b293KmNbo0z5K9Rnfg9Yi3`, after
`sanity-backup-2026-10-18-before-cafe-menu-documents.tar.gz`.

**`audit-seo-complete.js` passes 9 of 9 with the page in.**

#### Frank's pass, 2026-10-18

**The first two paragraphs of the intro are his**, and they are one paragraph
of his split at his own sentence break: the first becomes the hero's standing
line, the second the band. At 250 characters the whole thing ran to four lines
over the photograph. Not a word is altered. The third paragraph is the
allergen line and is mine.

**The draft his replaced opened on "cooked without industrial seed oils and
sweetened with maple syrup, honey or dates rather than refined sugar".** That
claim is off the page because he took it out, not by oversight. Do not put it
back without asking him.

The standing note is his too: "vessel" rather than "mug", and food as well as
beverages. It is **two lines**, as he wrote them, because they are two
separate offers rather than one sentence, and it is pulled up against the
intro band with a negative margin. SectionIntro ends on `py-24`, so the note
sat 96px clear of the paragraph it belongs with and read as a section of its
own.

**"Bars are $13 for 3"** is a section note on Energy Bars, which also becomes
that MenuSection's `description` in the markup.

**The /cafe block no longer says "Save or share the menu in one tap"**, which
was written when downloading the file was all that block did. The script
matches that sentence rather than replacing the paragraph, so an editor
rewording the rest in the Studio is not silently reverted by the next run.

**Prices print whole numbers without decimals**, "as everything is whole
numbers for that reason". Only the $4.50 bars show cents. `menuPrice` in
`lib/structured-data.tsx` is exported for this, because the page and the
`Offer` in the markup both need it and two copies of the rule would eventually
disagree with each other.

**Ingredient lines stop at three quarters of the measure**, from the `sm`
breakpoint up. At full width a long one ran under the price column and the two
read as one paragraph. Not on a phone: there is no price column to clear at
375px, and three quarters of 311px took the immunity latte to five lines.

**Two columns from `xl`, which he asked for so a wide window scrolls less.**
This is not the layout he rejected twice on the prose band. There, balancing
the columns meant cutting a sentence across the gutter; a menu section is a
discrete block that moves whole or not at all.

**The longer column is always the left one, by his rule on 2026-10-18.** CSS
`columns-2` decides that for itself and had put Smoothies, the tallest
section, on the right, leaving the right 512px longer. No CSS property says
"lean left", so `splitIntoColumns` in the page makes the decision and the
columns are real elements in a two cell grid.

The rule it uses: walk the sections in order, fill the left until it holds at
least half the total height, everything after goes right. The running total
only grows, so the first split past half is both the one that leans left and
the closest to even of the splits that do. Measured at 1680 after: six
sections left at 2066px against four right at 1480px.

**A grid of two cells, not of ten.** Ten cells lays the sections out in rows
and makes every row as tall as its tallest section, which leaves holes.

The heights `splitIntoColumns` estimates were read off the rendered page
rather than guessed. They only have to rank sections against each other, so a
section out by a few pixels cannot move the split; one out by half its height
could.

**`apply-cafe-menu.js` refuses text carrying Cf characters.** His menu copy
arrived with them, which is the CH-020 contamination route exactly: a paste out
of a rich text source into a field. `audit-unicode.js` runs after the write;
this runs before it. Everything he sent was retyped by hand, and the audit
reports 0 Cf in the dataset.

#### The menu page follows /cafe, not /services. 2026-10-18

**The photograph carries no text and the title sits under it.** Frank asked
for the title "below the hero image for more visibility and to make it
congruent with all the other sibling pages". This page's sibling is /cafe,
which does exactly that: a full bleed photograph, then the heading on white.

It used `SectionHero` before, which lays the h1 over the picture. That is
right for /services, /products and /about, where the second menu sits directly
under the band, and the cafe does not use that pattern.

**The heading and the opening prose run the full container width**, not capped
at the left column: "have it extend all the way across in width and not just
align to the left column." The item lists below keep their measure, because
the price column needs an edge to sit against. Measured at 1440: the heading
spans 45 to 1381, which is the container.

#### Three new photographs on /cafe, 2026-10-18

Frank sent them to replace three section images: the matcha latte, the energy
bars in place of a bowl of energy balls that are not on the menu, and a better
chia pudding. `scripts/swap-cafe-photos.js`, transaction
`b293KmNbo0z5K9RnfhO8Th`, after
`sanity-backup-2026-10-18-before-cafe-photos-documents.tar.gz`.

**They are whole, and a crop in the Studio now does something.** A first run
uploaded them cropped to the slot, 1506x2000 down to 1506x1189, because
`object-cover` centre-crops and that cuts the matcha glass off. Frank asked
for the originals instead: "leave them whole on Sanity and I will go in and
crop it myself."

**That needed a code change to mean anything.** `AlternatingSections` took a
bare url out of the query, so the crop and hotspot an editor drags in the
Studio were never read. `CAFE_PAGE_QUERY` now projects the image object as
`source`, and the component runs it through `urlForSectionImage`, so the
Studio's crop decides the frame. Without it, cropping there would have been a
silent no-op, the same class of trap as the blog alt in CH-028.

`source` is optional on the component's type and only the cafe query provides
it, so the other six callers are untouched and still centre-crop as before.
Until a crop is set, Sanity centres it, which is what the browser did.
**The Drive link he first sent could not be used**, and the reason is worth
knowing before anyone tries again: it was the top-level Curate Drive folder,
hundreds of files with phone-camera names, and the cafe shoot in it is **HEIF**,
which the Drive connector cannot open. It reads JPEG, PNG and PDF. Ask for the
images in chat.

**A fourth photograph came with them**, two tall textured glasses of iced
drinks under a pothos leaf, and it has no slot. Still his to place.

#### The outline button variant is dark on dark

Found here, worth knowing anywhere a second button is wanted. `components/ui/button.tsx`
gives `outline` `bg-background` and **no text colour**, and `--background` in
this theme is the dark green, so it paints a dark green box and lets the label
inherit the dark green around it. Measured: both `rgb(39, 52, 24)`. It renders
as a filled rectangle with nothing in it, and it looks correct in the source.

The PDF button spells its colours out rather than relying on the variant. Fixed
at the call site on purpose: the variant is shared, and repainting it would
change buttons on pages this ticket has not looked at.

**Still Frank's.** The block's description on `/cafe` reads "Save or share the
menu in one tap", written when the PDF was the only thing there. It is Studio
copy on `cafePage.menuDownloadSection.description`.

### CH-109 Eglinton Crosstown landing page

The LRT is open. Curate sits between Cedarvale and Forest Hill stations. Queries like "clinic near Forest Hill station" have almost no competition.

One page covering transit access, walking directions from both stations, and which services are available. The agency handles outreach to transit-adjacent businesses.

**Closed 2026-09-17, not built.** Frank asked whether a separate page would help more than the contact page; the evidence says no. Searches like "clinic near Forest Hill station" are answered from the Google Business Profile, a second copy of the contact page's directions adds nothing, and a page that exists to catch one phrase edges toward Google's doorway rules. The one real gap was that neither station was named anywhere on the site.

Folded into the contact page instead. `contactPage.howToGetHere` was rewritten in transaction `BDYd0dwqXI5F7Jzh2bQGWY`, after a documents-only backup, `sanity-backup-2026-09-17-before-contact-directions-documents.tar.gz`. It names Cedarvale and Forest Hill stations with walking directions from each, drops "Eglinton West Station", the old name, and the 32 bus, cut back to Mount Dennis when Line 5 opened on 2026-02-08, and loses an em dash. Frank approved the text, and the opening line about Lines 1 and 5 is his, lightly edited.

---

## Phase 5: cleanup

| ID     | Task                                                                                                                                                               |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| CH-110 | **Done 2026-09-13.** `lang="en-CA"` in `app/layout.tsx` |
| CH-111 | **Reversed 2026-10-13, and it is not coming back.** The visible "Last reviewed" line ran on treatment and blog pages from 2026-09-13; Frank had it off every page: "make a rule that this update stamp should never appear." `components/shared/last-updated.tsx` is deleted, both call sites with it. The case for it was that a reader judging health content wants to know how old it is; against it, `_updatedAt` moves on a typo fix, so the line dated the document rather than any review, and on a page nobody had touched in months it advertised that. `dateModified` stays in the `BlogPosting` markup, see the content rule above |
| CH-112 | **Done 2026-09-13.** Search form, six hub links, `noindex`, still a real 404. Deliberately not a redirect home: a soft 404 teaches a crawler a dead URL is a live page |
| CH-113 | **Done 2026-09-13.** `book_now`, `call_click`, `email_click`, `directions_click` and `file_download`, from one delegated listener in `components/shared/analytics-events.tsx`. See below |
| CH-114 | **Built 2026-09-18.** IndexNow submission on publish. Bing's index is what ChatGPT search runs on. See below                                                        |
| CH-115 | **Done 2026-09-13.** No longer emitted. The Studio field stays, since editors filled it in and deleting their work is not this ticket's job |
| CH-029 | **Done 2026-10-24**, see below |
| CH-030 | Add Claire to the team page and to CH-104                                                                                                                          |

### CH-113 Conversion events

**Done 2026-09-13.** Nothing was tracked before this. gtag loaded and counted
page views, so the numbers could say which pages were visited and never which
ones produced an appointment.

**One delegated listener, not a prop on every button.** Booking links are
rendered by at least five components and some arrive as portable text out of
Sanity, where there is no component to edit. A single capture-phase listener on
the document reads the href of whatever was clicked, so a booking link is
measured wherever it appears and whoever adds it next. `BOOKING_HOST` is the
one line to change if Jane is ever replaced.

**GA4 Enhanced Measurement is not the answer here.** It reports every outbound
click under one event name, so a Jane booking is indistinguishable from a click
on Instagram. It is also a property setting nobody controls from this
repository, so it can be switched off without anything in the codebase
changing.

| Event | Fires on |
| ------------------- | ----------------------------- |
| `book_now` | any link to `janeapp.com` |
| `call_click` | `tel:` |
| `email_click` | `mailto:` |
| `directions_click` | a URL carrying `daddr=` |
| `file_download` | any `.pdf` |

**Still to do by hand, and the events are worth little until it happens:** mark
`book_now` as a key event in the GA4 property, at Admin, Events. Claude Code
cannot do this from the repository.

**Done 2026-10-19: `book_now` and `call_click` are marked as key events** in
the GA4 property, so conversions are finally being counted. They are found
under Admin, Data display, Events, on the **Recent events** tab rather than
Key events, which only lists what is already starred.

**Neither is marked NPA, and that is Frank's decision, not an oversight.**
Marking an event NPA excludes it from ads personalisation while leaving
reporting untouched. It was put to him on 2026-10-19 with the argument for it,
that `book_now` fires on every Jane link including from the psychotherapy and
acupuncture pages, so an audience built on it is a health-adjacent signal, and
he chose not to. **Do not raise it again unless he asks**, and do not describe
the events as misconfigured because of it.

```bash
node scripts/audit-conversion-events.js https://www.curatehealth.ca
```

That checks the code is still shipped and reachable from every page, by finding
the event names in the JavaScript each page loads. It cannot prove an event
fires. For that, load a page, run
`window.gtag = (c, n, p) => console.log(n, p)` in the console, and click a Book
Now link. Verified that way on the homepage and `/contact` before merge: all
five fire, an internal link and an Instagram link correctly fire nothing, and a
real Book Now button already in the markup fires without any component edit.
| CH-117 | Retire the orphaned image assets. **Deferred by Frank on 2026-09-13, to be raised again later.** See below                                                        |

### CH-116 Retire the content nothing uses

**Done 2026-09-13.** 29 documents deleted from the dataset, then the code
that described them removed in #232.

The dataset held 18 document types the Studio did not register, so nobody
could open them, and most were read by nothing at all. Two classes sat
underneath that.

_The about duplication._ Five documents of type `aboutPage` and five more of
type `aboutPages`, the same five pages twice, created three days apart in July
2024. The `aboutPages` set looked live because `SITE_SETTINGS_QUERY` has a key
called `"aboutPages"`, and it looked live to a reading of the source rather
than of the query. It is a projection alias: a hand-built array selecting
`ourStory`, `ourTeam`, `missionAndValues`, `sustainability` and
`pillarsOfHealth` directly. **Do not read a key name as a type name.** The
footer has always read the real page documents.

_Superseded 2024 documents._ `accessibility`, `privacy` and `termOfUse`,
replaced by `legalPage`; `cafe`, `ourServices`, `highlight`, `popup`, `survey`,
`surveyLink`, `feedbackLink`; `metadatas` and three `pageMetadata`, an
invisible second source of page titles and descriptions, one of them touched as
recently as 2026-08-25; `footer` and `navigation`, which `LAYOUT_QUERY` fetched
on every page load and `shared/layout.tsx` discarded. Three of the 29 were
drafts.

**Kept:** the three `program` documents, which are CH-104 groundwork, and
`sanity/schemas/category.ts`, which has no documents but which CH-105 needs.

```bash
node scripts/audit-dead-content.js       # finds the class
node scripts/verify-dead-content.js      # proves each document is dead
node scripts/delete-dead-content.js      # dry run
node scripts/restore-dead-content.js --backup=PATH   # undo
```

**Three methods have to agree before anything is deleted**, and the third one
is the only one that asks the site: no live query selects the type, nothing in
the dataset references the document, and no string unique to it appears in
production HTML. "Unique" needed three corrections before it meant anything.
A path is not evidence, because the footer builds `/about/sustainability` from
a template literal and the assembled string exists in no document. A string
the source hardcodes is not evidence, because "Get Directions" is a button
label. And uniqueness is containment, not equality, because `metadatas` held
"Naturopathic Care" and that phrase sits inside a sentence of body copy on
`/services/naturopathy`. A document with no searchable strings left goes to
review rather than passing, since zero hits would otherwise mean zero looked
for.

**The deletion ran without approval.** A gate test was chained behind a
command that failed on a Windows path, and the shell carried on to a real
`--apply` that was legitimate by every check it made. Nothing broke, and the
export taken minutes earlier held all 29. The lesson is not a missing gate,
it is that a destructive command must never sit downstream of a step that can
fail. `--expect=<n>` was added for this: `--apply` now also requires the count
the dry run printed, which cannot be written before the dry run is read.
**Do not chain anything destructive after anything else.**

### CH-117 Retire the orphaned image assets. Closed 2026-10-13, not deferred

**Frank's decision: the unreferenced images stay, as a library to draw on.**
"I'm okay with leaving all the unreferenced photos as the library for if we need
it later." **Do not raise this again**, and do not treat an unreferenced asset
as a defect: the B Corp section photograph was built from one.

**His question was whether this was about space, and it was not.** The note
below already said so and it is worth stating plainly: the 807 MB is not a
constraint anybody has hit, and nothing about it reaches a visitor. The only
real cost was the Studio's media library, where dead images sit between the live
ones, and he has judged that cheaper than losing the archive. The three
verification gaps below are moot.

**CH-029 is a separate thing and still stands.** Downsampling oversized assets
is about what gets served, not what is stored. It is low value since CH-007
added `sizes`, so Next serves resized variants and the source dimensions mostly
do not reach anybody, but it is not the same decision.

The record of what was found, kept because it is the only survey of this
library:

367 of the 560 image assets are referenced by nothing, 807 MB. None appears
in production HTML. That is two methods, and CH-116 held documents to three,
so this is not ready. The argument for doing it is the Studio's media library,
where two dead images sit between every pair of live ones, not the storage.

Three gaps to close first. The corpus was the 41 sitemap URLs, so it misses
`/coming-soon`, `/login`, `/search` and `/studio`. A `cdn.sanity.io` URL
pasted as raw text rather than stored as a reference is invisible to
`references()`, so grep the source and the dataset text for asset ids.
Anything uploaded in the last 90 days stays regardless, since it may belong to
work that has not merged.

Some filenames want human eyes before anything runs:
`Eric_Profile_b&w_cropped.jpg`, `Andrew_Profile_Color_biggerbg.jpg`,
`Hero Image(1).png`. They are probably superseded versions of live images, and
probably is not the standard for a practitioner's photo. Fold this into CH-029,
which is the other pass over the same library.

### CH-114 IndexNow

**Built 2026-09-18.** A publish in the Studio now tells Bing which pages changed, so it fetches them again within minutes instead of on its own schedule. Bing's index is the one ChatGPT search and Copilot answer from. Google does not take part in IndexNow and is unaffected.

It rides on the Sanity webhook from CH-026, `app/api/revalidate`. After the search purge, which is unchanged and still unconditional, the route reads the published document by id, works out its pages with `pathsForDocument` in `lib/indexnow.ts`, refreshes them, and submits them. A treatment gives its own page and its category's; a post, its page and `/blog`; a practitioner, their page and the team page.

**The refresh comes first, on purpose.** Pages rebuild at most once a minute, and the first request after that minute is still served the old copy while the new one renders. On a quiet page that first request could be Bing, arriving because of the notice. `revalidatePath` purges the page outright instead. Checked on a local build: after a signed delivery for the contact page, the next request was a fresh render, while `/cafe`, not published, came back stale.

**Routed by document type, unlike the search purge**, because an address cannot be announced without knowing it. A new page type needs a line in `pathsForDocument`. Missing one costs an unannounced change and the usual minute of delay, not missing content. Types with no page of their own, the site settings above all, announce nothing: they change every page at once, and IndexNow asks sites not to resubmit everything for that. A deleted document can no longer be read to find its address, so it is skipped too.

**Production only.** Local runs and `scripts/test-revalidate-endpoint.js` refresh pages and log `reason=not-production`. The replay window described under CH-026 now also resubmits the same addresses, which is harmless; IndexNow may answer 429.

**The key is public by design.** `public/4a160620565829dc8bb7833ab29d32cb.txt`, matching `INDEXNOW_KEY` in `lib/indexnow.ts`. IndexNow reads it back from the site before accepting a submission, and a submission can only name this site's pages. To change it, add the new file and change the constant in one commit, then remove the old file.

```
[indexnow] ok, status=200 paths=/blog/some-post,/blog doc=post/abc
[indexnow] skipped, reason=no-page-for-type doc=siteSettings/731d...
[indexnow] refused, status=403 ...     the key file did not match
```

**Once after merge, and after any code change that alters many pages:**

```bash
node scripts/indexnow-submit.js           # dry run: checks the live key file, lists the sitemap
node scripts/indexnow-submit.js --apply   # sends every sitemap page
```

The dry run refuses while the key file is not live, so it cannot be sent before the deploy lands. 200 and 202 are both success; 202 means the key is still being checked, normal at first.

### The Studio's crop tool, made to work on the site. 2026-10-18

Frank asked to be able to crop any photograph himself, "without changing how
any of the current photos are cropped".

**Almost every photograph here was a bare asset url in a box with**
**`object-cover`**, so the browser centre-cropped it and the crop and hotspot
an editor dragged in the Studio were thrown away. 308 image objects in the
dataset, 28 carrying a crop and 29 a hotspot, nearly all of them ignored.

**The promise is kept by doing nothing when there is nothing to do.**
`framedImageUrl` in `sanity/lib/image.ts` returns undefined unless a crop or a
hotspot is stored, and `components/shared/sanity-image.tsx` then serves the
same bare url as before, byte for byte. The feature is dormant until somebody
drags a frame, and live the moment they do. That is what lets it go on every
photograph at once.

**Every Sanity photograph on the site now honours it**, which is the standing
rule Frank set on 2026-10-18: "whenever we crop or hotspot any photo
whatsoever in Sanity, it doesn't get ignored on page". 24 more call sites
across 20 files moved onto `SanityImage`, and the `{asset->}` projections
gained `crop` and `hotspot`, which they had been dropping.

**`fill` images get the crop rectangle and no box.** A `fill` image takes its
size from its container, which the component cannot know, so
`croppedImageUrl` applies the Studio's rectangle and leaves `object-cover` to
fit the result, exactly as before.

**Not every `<Image>` is a Sanity photograph.** The circle text on the home
page is a local import and stays on `next/image`; there is nothing in the
Studio to crop. A sweep over `<Image>` tags will catch it, and TypeScript is
what says so, since a static import is not a url.
**`scripts/audit-image-framing.js` is the proof.** It records every image url
on every page in the sitemap, and compares. Take the baseline before the
change, with `--save`, from a build that does not have it.

```bash
node scripts/audit-image-framing.js http://localhost:3000 --save
node scripts/audit-image-framing.js http://localhost:3000
```

**Its first version passed blind and that is the trap to know.** Every image
here is served as `/_next/image?url=<the real one>`, and it compared the outer
path, so all 387 images normalised to the string `/_next/image` and the check
reported no change while a photograph had in fact moved. It unwraps the
optimiser now.

**Ten urls changed on two pages, and both are understood.**

- **/about's hero reframes by 1.5%, and Frank kept it.** Somebody had already
  set a hotspot on it in the Studio and the site was ignoring it. Turning the
  tool on makes their choice count: the crop starts at y 761 of 3073 rather
  than the 715 a plain centre crop gives, 46px down. He said "use the hotspot"
  on 2026-10-18, so this stands.
- **/about/our-story's four section photographs lost a `rect` and look
  identical.** They were being cropped by Sanity to 1408x1112, a ratio of
  1.266, and are now the plain url in a 704x556 box, a ratio of 1.266. Same
  framing, different delivery, and the same path every other page takes.

**The band is olive green filling platinum**, Frank's colours on 2026-10-18,
replacing the sage hover it shipped with. Platinum is #DBDED9, pale enough
that the white text would vanish on it, so the heading and the line under it
turn dark green on hover: the same pair as the resting state, the other way
round.

**The cafe's hours block reads as two headings.** "Hours" was `text-lg
font-medium` beside a `text-3xl font-light` "Visit the cafe", so it read as a
label rather than its pair. Same size and weight now, and the days of the week
are no longer bold.

**The three cafe photographs are stored whole**, 1506x2000 with no crop and no
hotspot, so Frank can frame them in the Studio himself. Until he does, the
browser centre-crops as it always has.

### The service and treatment heroes honour the Studio too. 2026-10-25

The standing rule from 2026-10-18, that a crop or hotspot set in the Studio is
never ignored on the page, had a hole in it covering **24 pages**: every
service category hero, every treatment hero, and the hover preview of a
service on the homepage. All three rendered through plain `next/image` with a
declared width and height, so the bare asset url went to the optimiser and the
browser centre-cropped whatever came back. Framing one of those photographs in
the Studio did nothing, and the only sign was that nothing happened.

**`SERVICE_BY_SLUG_QUERY` had been projecting `hero_imageSource`, with the crop
and the hotspot in it, for weeks. Nothing read it.** A projection carrying the
data is not the same as a page using it, and neither typecheck nor audit can
tell the difference.

**`fill` is the fix, not simply passing the image object.** `SanityImage`
reads a hotspot only for a fill image, because a hotspot becomes
`object-position` and that needs the element to take its size from a box
rather than from a declared width and height. So the heights moved off the
`<img>` and onto a wrapper: `h-[254px] md:h-[364px] lg:h-[608px]` on a
treatment, `h-[400px] md:h-[550px]` on a category, with `object-cover` left
where it was.

**Nothing moved. Frank asked for that guarantee and it was measured.**
`audit-render-baseline.js`, local against a production baseline taken the same
day: 59 addresses, **zero non-image changes**, and on the 24 pages with an
image difference the difference is the class and style attributes only. The
file, the width, the quality, the srcset and the alt are byte for byte what
production serves. In a browser the acupuncture hero is 1009x608 at
`object-position: 50% 50%` on both, from the same url.

**One hero had framing stored and ignored, and it is parked rather than
honoured.** Acupuncture. Somebody dragged a frame at some point and the page
never read it, so wiring the Studio up would have moved that one page, which
is the thing Frank asked not to happen.
`scripts/park-acupuncture-hero-framing.js` holds the values and `--restore
--apply` puts them back in one command. The crop takes 12.3% off the top,
which shifts the band down about 6% of the frame.

**Both halves were proven end to end before parking it.** Restored, the hero
served `rect=0,550,6720,3928`, the exact stored crop, with
`object-position: 49.8% 59.2%`, the exact stored hotspot. Parked, it is back
to the bare url at 50% 50%.

**Read the hero out of a browser, not out of a grep.** Several pages carry
more than one `sizes="100vw"` image, so `grep -o ... | head -1` reads whichever
comes first in the markup and that is not the hero. A grep against the wrong
element reported the hotspot missing when it was applied.

### One hover on every link, and the About menu on its children. 2026-10-18

**The sweep from the /services menu is now every underlined link on the
site.** The hairline is drawn at full width, scaled to nothing from the right,
and on hover the origin flips so it grows in from the left over half a
second. Frank asked for it everywhere "to stay consistent", naming the footer
Services and About and the Learn More on Our Team.

`lib/hover-underline.ts` holds the one copy. It was already duplicated between
`section-navigation.tsx` and `our-programs-navigation.tsx`.

**THE RULE, in his words on 2026-10-18: "all animations that already had an
underlining animation, but just appeared versus a sweep. I want all of them
that do have an appearing underline to convert to a sweep underline."**

So: an element whose underline merely appeared on hover gets the sweep. An
element with no underline at all is left alone. That is the whole test, and
it is worth applying rather than judging what looks like a button, which is
the mistake that took two rounds to settle.

**The footer is the one exception and it is his.** The address, the email, the
number and the child lists under Services and About keep a plain underline:
he named them. Only the three headings there sweep, and the mobile accordion
matches, being the same footer on a phone.

**Accordion triggers sweep too**, which is what the sidebar's Services,
Programs and About are. That reaches every accordion on the site, all of
which had an appearing underline, so the rule holds.
**`after:bg-current`, not a colour.** The line takes the text colour, which is
what lets the footer use it: those links are white on the dark green, where
the old `after:bg-primary` would have drawn dark green on dark green.

**`GROUP_HOVER_UNDERLINE` is the card variant**, for a title that reacts to
its whole card rather than to itself. Those call sites used
`group-hover:underline` before.

**`components/ui/*` is left alone.** Those are shadcn primitives behind
buttons and accordions all over the site; the ask was about links.

#### Two ways the line lands in the wrong place

**It is positioned against the padded box, not the text.** The footer's
Services and About headings carry `pl-3`, so the line began 12px to the left
of the word. `after:left-3` does not fix it: it and the shared `after:left-0`
have the same specificity, so Tailwind's own ordering decides and `left-0`
wins. **Put the sweep on the unpadded element instead**, which here meant the
`<Link>` inside the `<h2>` rather than the heading.

**`top-[110%]` is 110% of the element, so a tall element throws the line
down.** Our Team's "Learn More" is a flex row with `py-4`, a 56px box, so the
line sat well under the words: "way too far from the words". The sweep moved
onto a `<span>` around the text, driven by a `group/learn` on the link.
Measured after: 2px below the text, the same as the section menu's.

#### Moving a class string into lib silently deletes it

**Tailwind only scanned `pages`, `components`, `app` and `src`.** Putting the
sweep in `lib/hover-underline.ts` meant Tailwind never saw those class names
and emitted no rules for them, so the class sat on every element and did
nothing. It killed the hover on the services menu it came from, not only on
the new ones.

`./lib/**/*.{ts,tsx}` is in the content globs now. **The symptom to recognise
is `content: none` on the `::after`**, with the class present in the markup:
that is a rule Tailwind never generated, not a rule that lost. Check it the
same way, by reading the computed `::after` rather than by eye, because a
hover that does nothing looks like a hover you have not triggered.

#### The About children carry the section menu

/about had the band and its five children did not, while every page under
/services carries the services one. `components/layout/about-pages/about-navigation.tsx`
is on all six now.

**It fetches its own list**, unlike `ServicesNavigation`, which takes one as a
prop. Every services page already had the list to hand; a child About page's
query knows nothing about its siblings, and threading one through five routes
costs more than six fetches of a six item list on statically rendered pages.

On Our Team the band sits above the heading rather than under a photograph,
because that page has no hero image.

### Our Services and Our Programs are one row design. 2026-10-18

Frank: the two home page sections "serve the same purpose" and should look
alike. They did not: Programs had a coloured bar, roomier rows and more air
before the arrow, and Services had the hover sweep.

Both rows are now a bar, the name, and the arrow, with `gap-4 md:gap-6`
between rows and inside each one. Measured on the rendered page: both
sections have a 15px bar, 24px from the name to the arrow and 24px between
rows.

**The sweep is on the name, not on the row.** On the row the line would run
under the bar and the arrow too. That is what let Programs take it without
looking wrong, and Services moved to match.

**A service carries its own `barColor`, the same field a programme has.** The
three were seeded with the programmes' own palette, `#888D76`, `#AFBD8C` and
`#DBDDD8` dark to light, by `scripts/apply-service-bar-colours.js`,
transaction `b293KmNbo0z5K9Rnfkl4Sp`, after
`sanity-backup-2026-10-18-before-service-bar-colours-documents.tar.gz`. It is
editable, so those are a starting point. **A service with the field empty
draws no bar**, which is the right failure: a bar of no colour is worse than
no bar.

There are three active services and three programmes, so the two lists
already matched in length; nothing was added or hidden to make them.

**A programme that is not a link gets no sweep**, because the `group` lives on
the link. That is correct rather than a gap: there is nothing to click.

### The products carousel, and the TENS photograph. 2026-10-18

**The product titles were sitting under the photographs**, on the home page
carousel, at every width from 1400 up. Frank asked for it fixed and for it not
to come back "on any aspect ratio, whether it's desktop, mobile, or tablet".

**`object-contain` was doing nothing to stop it, and that is the thing to
know.** The box was `2xl:h-64`, 256px, and the image was an ordinary
`<Image width={350} height={350}>`. `object-contain` governs how the file sits
inside the element; it says nothing about the element's own size, so the
`<img>` kept its natural height and simply ran past the box. Measured before
the fix at 1700: image heights 272 to 378 in a 256 box, four of the five cards
overlapping the heading by 23 to 45px.

It is a `fill` image in a box with a definite height now, `h-56 md:h-64
2xl:h-72`. `fill` is absolutely positioned to the box, so the picture is
scaled to fit inside it whatever the source ratio and the row below cannot
move. The height is set at every breakpoint rather than only at `2xl`, which
also lines the five images up with each other.

Measured after, on a local build, image against box and the gap to the title:

| viewport | box | overflowing | gap |
| --- | --- | --- | --- |
| 375 | 224 | 0 of 5 | 16 |
| 768 | 256 | 0 of 5 | 16 |
| 1024 | 256 | 0 of 5 | 16 |
| 1440 | 288 | 0 of 5 | 16 |
| 1700 | 288 | 0 of 5 | 16 |

The gap is the `mb-4` and nothing else, which is the point: with `fill` there
is no arithmetic left that can go wrong.

**`2xl` is 1400 on this project, not 1536.** The old `sizes` named 1536px, a
breakpoint `tailwind.config.js` does not have, so that branch never matched
where it was meant to. The new values were read off the rendered box at each
width, 287 at 375, 552 at 640, 325 at 768, 422 at 1400 and 427 beyond, and
each one sits just above its widest measurement, per the CH-007 note that a
hint which is too small is worse than none.

**Measure a carousel after it settles.** Embla recomputes on resize, and a
reading taken 400ms after a viewport change gave box widths of 85px at 375 and
781px at 1024, both nonsense. At 1400ms they were stable. A related trap: at
`innerWidth` 1024 the media queries see 1009, because the scrollbar is outside
the layout viewport, so the `lg` rules do not apply at the width you think you
are testing.

**The carousel honours a Studio crop now**, which it did not: the query has
carried `imageSource` since the crop work, and this call site was still
reading the flattened url. It is `SanityImage` like the rest.

#### The HiDow XPD12, cut out

The photograph on the page was a stock stimulator. Frank sent a photograph of
the unit Curate actually sells and asked for the background out and the
shadows gone, to match the other product images. (He said PDF; the house
format is a transparent PNG, which is what the other five are and what this
is.)

`scripts/swap-tens-photo.js` uploads the finished file and repoints the
product. It does not make it. The cutout was done on a canvas in the browser,
as the B Corp composite and the Outdoor Pilates crops were, because this
project has no image library.

Three things about the method, in case it is needed again:

- **Flood fill from the frame edges, never a global threshold.** The grey
  print on the electrode pads and the lit screen are as bright as parts of the
  shadow, so a threshold would have punched holes through the product. Nothing
  interior is reachable from the edge, so the fill cannot.
- **The backdrop the product encloses needs its own seed.** The loop of cable
  at the bottom right wraps a patch of the sheet, and the first pass left it
  as a white blob. It is found by labelling what the fill missed, kept only
  where it is as bright as the sheet, then flooded by the same rule as the
  edges so the shadow running off it goes too.
- **Unmix the white out of the partly transparent rim.** Otherwise every edge
  keeps the white it was photographed against: invisible on this white card,
  and a pale fringe the first time somebody puts it on a dark background.
  Measured after, the rim's mean luminance is 35.8, so there is none.

The cutout is 1000x648 RGBA, trimmed to the content. The shadows are gone
rather than faded: the sheet reads 243 to 253 and the shadow bottoms out near
231, well above the cutoff, so the whole of it clears.

**The alt text was written from the photograph**, per CH-028. The old one
described a generic stimulator with "multiple electrode pads". Transaction on
the product document after
`sanity-backup-2026-10-18-before-tens-photo-documents.tar.gz`.

The superseded `Tens MachineTransparent.png` stays in the library,
unreferenced, per CH-117.

### The consult buttons went to Embodia. Repointed 2026-10-18

**Curate does not use Embodia any more, and five buttons still sent people
there.** Every product page's consultation button pointed at
`https://curatehealth.embodiaapp.com/patient_portal`. Frank found it on the
TENS page and asked for a sweep.

They go to Dr. Frank Nhan's complimentary 15 minute consultation now,
`https://curatehealth.janeapp.com/#/discipline/1/treatment/50`, which is the
address he gave.

| page | button |
| --- | --- |
| /products/tens-machines | Schedule Your TENS Therapy Consultation |
| /products/compression-stockings | Schedule Your Compression Stockings Consultation |
| /products/custom-foot-orthotics | Schedule Your Custom Orthotics Consultation |
| /products/professional-grade-supplements | Schedule Your Supplement Consultation |
| /products/custom-knee-braces | Schedule Your Custom Knee Brace Consultation |

All five were `product.callToAction.ctaLink`, rendered at
`app/products/[slug]/page.tsx:170`. **Nothing in the source held an Embodia
address**, so a grep of the repository finds none of this: it was entirely
data.

**The treatment id was checked on the live booking site, not trusted.**
`#/discipline/1/treatment/50` is "Complimentary 15-Minute Chiropractic
Consultation", offered by Dr. Frank Nhan, 15 minutes, $0.00. This is the
CH-104 lesson: the one time a pasted Jane id went in unchecked it turned out
to be Cold Plunge & Sauna.

**A side effect worth knowing: these five buttons are now counted.** CH-113's
`book_now` fires on any link whose href contains `janeapp.com`, so the product
consult buttons were firing nothing at all while they pointed at Embodia.
Every product consultation started from these pages has been invisible in GA4.

`scripts/audit-booking-links.js` is the sweep, and it is what to run after any
change that touches a booking URL. **It walks every string in every document
rather than reading a list of field names**, because these links sit in
treatment CTAs, product CTAs, portable text and site settings, and a field
list written from memory is how one gets missed. It prints every URL in the
dataset grouped by host, which is the useful part: it is also how
`systeme.io` surfaced, on `newsletterSection.endpointUrl`, the newsletter
form's endpoint. That one is in use and was left alone.

Hosts after the change: 27 janeapp.com, 0 embodiaapp.com.

`scripts/repoint-embodia-to-jane.js`, transaction `EKyEZOyq4DKl6IWNZjRNQU`,
after `sanity-backup-2026-10-18-before-embodia-to-jane-documents.tar.gz`. It
patches drafts as well as published documents, since a draft holding the old
link would put it back on the next Publish; there were none.

**The button wording was left alone and may want a look.** "Schedule Your
Compression Stockings Consultation" now opens a chiropractic consult with Dr.
Nhan, which is what Frank asked for, but the five labels name five different
things and the destination is one appointment type.

### The newsletter signup reached nobody. Fixed 2026-10-18

**Every newsletter signup on the site was being thrown away, and the site
thanked the person anyway.** The form sits in
`components/shared/layout.tsx`, so it is on every page. Frank added an
address through the live site and no contact appeared in Systeme.io.

Two faults, and the second is what hid the first for however long this has
been running. The setting in Sanity was created 2024-02-13 and never touched.

- **The wrong shape.** `newsletterSection.endpointUrl` is
  `https://systeme.io/embedded/14262515/subscription`, which is an ordinary
  HTML page with a subscribe form on it. That form posts `email=...` as
  form-encoded data. The route was posting JSON, which Systeme.io does not
  read, so every submission was rejected.
- **The status code proves nothing.** Systeme.io answers 200 to anything
  posted at that address, including a body with no email in it at all,
  checked. The route took the 200 as success, so it reported "Form submitted
  successfully" every time.

**The signal is whether the subscribe form comes back.** A rejected
submission hands the form back, which is the ordinary web pattern, and the
reply is about 3 KB with the address echoed into the field. An accepted one
returns the thank-you page, about 18 KB, with no form on it. Confirmed
against both outcomes on the live endpoint. `REJECTED_MARKER` matches
`name="email"` rather than any thank-you wording, because the page can be
re-themed in Systeme.io and the field name cannot.

**Systeme.io is double opt-in**, which changes what a success means and what
the visitor should be told. A 200 means the confirmation email has gone out,
not that the contact is confirmed, and a new contact sits unconfirmed until
the person clicks the link. The message said "You are now signed up"; it says
"Check your inbox" now, with the reason. Somebody told they are subscribed
has no reason to go and click anything.

Two exclamation marks went with it, "You are now signed up!" and "Uh oh!
Something went wrong.", both against the content rules. **Neither audit could
have caught them**: `audit-content-rules.js` reads rendered pages and a toast
only exists after somebody submits the form. Worth remembering that the
content rules reach strings in components that no page ever prints until it
is interacted with.

```bash
# No email, and a malformed address, both 400. A real address, 200.
curl -s -X POST -H "Content-Type: application/json" -d '{"email":"you@example.com"}'   http://localhost:3000/api/newsletter-signup
```

Log lines carry a `[newsletter]` prefix so they can be grepped in the Vercel
stream, as `[revalidate]` and `[indexnow]` do.

**The sturdier version is Systeme.io's own API** at `api.systeme.io`, which
answers in JSON and states plainly whether it worked, rather than being read
off a web page. It needs an API key from the Systeme.io account. Worth doing
if this breaks again, and the thing to reach for rather than tightening the
HTML matching further.

### A refused newsletter signup is no longer lost. 2026-10-18

Frank asked for a safety net after the fault above, which ran from
2024-01-29 and threw away every address with nobody able to say how many.

**The Sanity dataset is public, so the addresses cannot go there.** Checked
2026-10-18: `rwc5kyvy.api.sanity.io/.../data/query/production` answers a
query with no token at all. A document holding somebody's email address
would be readable by anyone who asked. **Worth knowing well beyond this
ticket: nothing private goes in Sanity.**

So a refused signup is forwarded to Formspree, which the contact and programs
forms already post to. It is private, already in the stack, and it emails
Frank the moment it happens. **That last part is the half that matters.** The
original fault lasted two years and nine months precisely because nothing
ever said a word; storage alone would have been a pile nobody opened.

`NEWSLETTER_FALLBACK_ENDPOINT` holds the Formspree form id. **With it unset
the address is written to the log instead of dropped**, which is weaker,
since Vercel keeps those briefly, but is never nothing. If the forward itself
fails the address is logged too, so a wrong endpoint cannot turn this back
into a silent loss.

```bash
# Start the target pointed at the catcher the script runs, then:
NEWSLETTER_FALLBACK_ENDPOINT=http://localhost:8892/catch npm start
node scripts/test-newsletter-safety-net.js
```

**It tests against the real Systeme.io, not a stand-in.** `a@b` has an @ so
it passes the route's own check and no usable domain so Systeme.io refuses
it, which exercises the genuine refusal path end to end. Nothing it sends can
ever be added to the list, since every address it uses is one Systeme.io
refuses.

All three paths were exercised on a local build against the live endpoint:
refused with the forward working, the address arrives and the visitor gets a
502; refused with the forward deliberately broken, the address is in the log;
accepted, 200 and "Check your inbox".

**Still to do by hand, and the net is weaker until it happens:** create a
Formspree form for this and set `NEWSLETTER_FALLBACK_ENDPOINT` in the Vercel
project. Until then a refused address only reaches the Vercel log.

**The address must not go to Formspree in a field called `email`.** It did,
and the first real refusal on the live site sent nothing: Formspree reads a
field of that name as the reply-to address and validates it, answering 422
"should be an email". Fixed 2026-10-19; it is `refusedAddress` now, and under
any other name the value is passed through untouched.

**This failed for exactly the addresses it was built to catch.** The ones
Systeme.io refuses are mostly malformed, and a malformed address is precisely
what Formspree will not accept in that field. A valid address would have gone
through, so the fault was invisible to every test that used one.

**The local catcher could not see it**, because it accepts anything, which is
why the test now asserts the payload has no field named `email` rather than
only that the address arrived. A stand-in that is more permissive than the
real service will pass things the real service refuses.

**The confirmation notice is over the whole page, for ten seconds.** Frank,
2026-10-18: people were missing it in the bottom right corner.
`components/shared/confirmation-overlay.tsx`, used by the newsletter success
only; the failure notice stays an ordinary toast.

**It can always be closed, and that is not a detail to trim.** A panel over
the whole page that cannot be dismissed for ten seconds traps anyone who has
already read it, and traps a keyboard or screen reader user worst of all. So
ten seconds is a maximum rather than a minimum: Escape, the close button and
the backdrop each end it at once. Focus moves to the close button when it
opens and returns where it was on close, and the page behind cannot scroll
while it is up.

Measured on a local build: visible for 10,048ms, scrolling restored after,
all three ways of closing it work, and the panel is 343x292 inside a 375px
phone with room on every side.

**A ten second window outlasts a tool round trip**, so a screenshot taken
after the call that opens it catches an empty page and reads as a broken
overlay. Hold the timer open to photograph it, as with the lazy footer image
in the B Corp note.

**What happens to somebody who never confirms.** Systeme.io keeps them as a
pending contact, and per their own glossary a pending contact is excluded
from broadcasts and sequences and may be auto-purged after 14 or 30 days. So
an unconfirmed address is visible in the account and cannot be mailed, which
is not the same as being signed up. That is why the message says "Check your
inbox" rather than "You are now signed up": somebody told they are already
subscribed has no reason to go and click the link.

### The Recovery Sanctuary has one name, and the programme page is off. 2026-10-19

**Two treatment pages had invented their own names for the one outdoor
space**, "Outdoor Yoga Sanctuary" in five fields and "Outdoor Pilates
Sanctuary" in two. That breaks the naming rule above, and reads as three
different places when there is one. They say Recovery Sanctuary now.

**The physiotherapy call to action was the naturopathy one, pasted whole.** It
named "Naturopathic Care services" and talked about the healing potential of
nature and about natural therapies, on a page about physiotherapy. Swapping
only the service name would have left the rest, so it is rewritten around
assessment, hands-on treatment and targeted exercise. **The naturopathy page's
own copy is identical and correct, and was left alone**; a sweep for that
phrase finds two pages and only one is wrong.

`scripts/fix-sanctuary-naming.js`, transaction `7WrwYzu9WnIQ7m3iWg7VLu`, after
`sanity-backup-2026-10-19-before-sanctuary-renames-documents.tar.gz`. Every
change states the text it expects and the script refuses the whole run if one
no longer matches, per the dash sweep note.

#### The Curate Lifestyle Program page honours its switch

**It is switched back on, and live.** Read 2026-12-15: `isActive` is true on
the program document (last edited 2026-11-01), and
`/our-programs/curate-lifestyle-program` answers 200. Frank: "program page has
been live for a long time now". Everything below still describes how the
switch works; only the October state is out of date. The same day,
`scripts/apply-curate-lifestyle-cohort.js`, transaction
`4CSw36gKrwCvt85jIllltX` after
`sanity-backup-2026-12-15-before-curate-lifestyle-cohort-documents.tar.gz`,
set the check-ins to three each ("Nine Additional Check-Ins"), the group
sessions to a 40 minute lecture and 20 minutes of discussion and Q&A, the
Curate Lifestyle call to action to the third cohort with no date, and the
/our-programs price to $800.

`isActive` has been false since January and **five separate things ignored
it**, so the page was live, linked, listed and searchable. Frank settled it on
2026-10-19: the page is off.

Each of the five asks the dataset rather than being told, so they cannot
disagree with the switch or with each other:

| Where | How |
| --- | --- |
| the page | `SERVICE_LIFESTYLE_PROGRAM_BY_SLUG_QUERY` filters `isActive`, and the route calls `notFound()` |
| the sitemap | `SITEMAP_QUERY` counts only active ones |
| llms.txt | its own projection filters `isActive` |
| the link on /our-programs/curate-lifestyle | `SERVICE_LIFESTYLE_BY_SLUG_QUERY` reports `programActive`, and the button is not rendered when it is off |
| site search | `INDEX_DOCS_QUERY` filters it, in both copies |

**`notFound()`, not `return null`.** Returning null renders the layout around
an empty page, which tells a crawler the address is alive. Both the component
and `generateMetadata` are gated, per CH-001: fixing only the body leaves
`generateMetadata` throwing on what the query did not return.

**The comment in `app/api/search/route.ts` said this mismatch was Frank's to
resolve and that search should not paper over it either way.** He has resolved
it, so the filter is in and the comment records why it changed.

Verified on a local dev server: the page 404s, the sitemap and llms.txt have
no mention of it, the Curate Lifestyle page no longer links to it and still
answers 200, and site search returns nothing for it. `audit-content-rules.js`
passes on 52 pages, `audit-llms.js` and `audit-orphans.js` pass.

**Switching it back on needs the Search Console step**, the same as a
practitioner: the address stays in Google until Google recrawls, so ask for
indexing again through URL Inspection rather than waiting.

**The machine could not complete a production build**, so this was verified on
`next dev` rather than `npm run build`. The Next build worker died three times
with 1.8 GB of free RAM and 5 GB of free disk. Everything this change touches
is routing and data, which dev exercises identically; a build is still worth
running before the next merge that touches rendering.

### Share cards

**Every page carries a share image, since 2026-09-18**, apart from `/about` and `/products`, which need a picture chosen in the Studio. Nine pages had none, all built this year: the six practitioner pages, `/blog`, `/about` and `/products`. A shared link to any of them showed a bare card.

- A practitioner page uses the person's photo unless a share image is set under SEO. With no hotspot set, the card centres a third of the way down, where a face sits in a portrait; centred, the band cut through Dr. Nhan's and Andrew's foreheads. A hotspot dragged in the Studio replaces this. Checked by eye on all six.
- A blog post uses its own photo, and `/blog` the newest post's. `/blog`'s search details live on "Home | Blog Section" in the Studio, under "SEO For The Blog Page", because the blog page has no document of its own. A description typed there also becomes the RSS feed's.
- `og:site_name`, `og:locale` and `og:type` were missing from every page but the homepage. Next replaces the layout's `openGraph` with the page's rather than merging them, so the layout's values never reached any page with metadata of its own. `buildPageMetadata` sets all three now, and blog posts are `article` with their published and modified dates.
- A query that selects an image's URL and not its asset id, the blog post query for one, still gets a 1200x630 card: the id is read back out of the URL.
- `twitter:site` is gone. It held the brand name, where X expects a handle, and Curate has no X account.

`scripts/audit-metadata.js` now fails a page with no `og:image`, one that does not load, or no `og:type`. Run against production before this change, it named all nine pages.

It still fails on four pages whose title and heading differ, `/about/our-story`, `/our-programs`, one blog post and Outdoor Yoga Therapy, and warns on two 158 character descriptions. All of that is content in Sanity, raised with Frank on 2026-09-18.

### Section pages: one hero, one second menu. The rule, set 2026-09-20

**Every section of the site looks the same at the top, and there is one component for each half.** Frank asked for the services pattern to be the template and for it to bind anything built later, after `/products` shipped with a different shape and the second menu had been written twice.

- `components/shared/section-hero.tsx`: a photograph the full width of the page, 400px tall and 550px from the medium breakpoint, dimmed to 60%, with the page's h1 over it at the bottom left inside the container and the standing line under it at 80 characters. Marked `priority`, `sizes="100vw"`.
- `components/shared/section-navigation.tsx`: the sage band directly under it. The section's own name first, then a divider, then the pages in it. The page's font, light weight, dark green. Container width, 2rem above and below, 1rem between items. On hover a hairline sweeps in under the word from the left over half a second, and stays drawn on the page you are on. One line that scrolls sideways on a phone, never wraps. Give the label an href when the section has a hub page, leave it off when it does not.

`ServicesNavigation` and `ProductsNavigation` are thin wrappers over the shared one, so their call sites did not change. The legal pages took the menu on the same day, with "Legal" as plain text because there is no `/legal` index. **Build the next section from these two, not from a copy.**


### Section pages: and a third component, the prose band. 2026-10-12

`components/shared/section-intro.tsx` is the band of prose between the second
menu and the card grid, plus `toParagraphs`, the blank-line split every intro
field uses. /about had it first; Frank asked for /services and /products to read
the same. **Three components now, not two. Build the next section from all
three.**

**The first paragraph is the hero's standing line, the rest is the band.** One
field holds a page's whole prose and the page splits it, so there is no second
field to drift and an editor writes in one place. On /services
`servicesHeroSection.subtitle` stays as the fallback when `intro` is empty,
which is what that page showed before.

**Two columns from the large breakpoint, and the reason is the bug it fixed.**
The band was `container max-w-[70ch]`. `container` is configured `center: true`,
so the 70ch box was centred in the viewport while the grid below it spanned the
whole container: the text floated in the middle with the photographs sticking
out either side. Dropping the cap alone lines the edges up and gives a 165
character line, so the band fills the container and splits in two. Measured at
1600px: text 125 to 1461, grid 125 to 1460.

Multi-column rather than a two-column grid, because this is continuous prose and
should read down one column then down the next. `break-inside-avoid` keeps a
paragraph whole. A single paragraph stays one column: it cannot be balanced
across two without being split, and one short paragraph alone in the left half
would look like the bug above.

**The copy.** /services is Frank's own, corrected for grammar and tone; every
change is listed in the pull request. /products is a draft he approved the same
day. `scripts/apply-section-intros.js` writes both and checks them against the
content rules before it will.

**It applies in two phases, one deploy apart**, and refuses to run them
together. `--phase=1` writes `servicesHeroSection.intro`, a field the deployed
code does not read, so the live site is unchanged. `--phase=2` writes
`productsPage.intro` **after** the merge deploys: that field is already live and
is read whole as the hero's standing line, so writing 123 words into it under
the old code would spill three paragraphs over a 400px hero on a public page.

```bash
node scripts/apply-section-intros.js --apply --phase=1   # before the merge
#   merge, let it deploy
node scripts/apply-section-intros.js --apply --phase=2   # after
```

**The blog byline portrait is grayscale until the row is hovered**, which is
what every other photograph of a practitioner does, on the team page and in the
hub grids. The house mark is not: it is painted flat white already, so grayscale
on it is a no-op and a hover that changes nothing reads as broken. `group` moved
from the link to the row so an unlinked byline still colours its portrait, and
the name is underlined on hover only when the row is a link.


**`/products` was rebuilt to match**, which is what started this: it opened on a bare white band while every other section opened on a photograph. It now carries the hero, then the products menu, then the same grid the services page uses. `productsPage.heroImage` holds the photograph, with its own alt text, and the page still renders the old heading block if that field is ever empty.

The photograph is a placeholder chosen from the library on 2026-09-20: a practitioner's hands supporting a patient's knee during an assessment. **Nothing in the library shows a product being fitted**, which is what Frank wanted; the five product banners are the closest and all five are already used on their own pages. Replace it in the Studio when there is a photograph of a real fitting.

### The copy and SEO review with Frank, open since 2026-09-19

**Every rewrite is approved one at a time, on a page built for it:** https://claude.ai/artifact/XSbS6Zx9ibbzNzL3o1rdzR. 102 items, each showing the live text beside the proposal, with approve, edit and keep. Frank's choices are saved in the page's own store, at `decisions/<itemId>`, and read back with the ArtifactData tool. Nothing is written to Sanity until he has decided, and the live text is checked against each item's "before" at write time.

What is in it: the two decisions below, the search and share details still missing (`/about`, `/products`, `/blog`, Safa, the cafe description), photo descriptions, 79 page copy fixes, and five lines written into the code.

**The review page stays, and so does the breakdown page. Frank, 2026-10-19.**
**Do not propose retiring either page.**

**THE 42 ARE SETTLED. Frank, 2026-10-28. Do not re-raise them, do not offer to
re-check them, and do not list them as outstanding work.** He went through
them one at a time, in his words: "We've already gone through the 42 decisions
days ago, so really, no need to revisit this. You can check in our previous
conversations because we didn't just go with what I decided previously. We
went one by one and decided what to do and what to keep."

So the figures below are a record of what was found in October, not a backlog.
The pile they describe no longer exists.

**Of his 48 decisions, only 6 are live word for word**, checked against the
dataset on 2026-10-19: c11, c12, c17, c47, c53 and c54. Fifteen more were
handled by other work in different words, and **27 were never applied at all**.

The reason is worth knowing, because it was nearly missed. **The dash sweep on
2026-10-11 rewrote the same fields with its own wording rather than his.** It
cleared the punctuation, so the content rules pass and the fields look
attended to, while the edits he approved in September are not there: the
Curate Lifestyle opening still carries "elevated by intention", which he cut.
A page passing the audits is not evidence that his decisions were applied.

The side-by-side of all 42 that are not live as approved, with the live text,
his text and a word-level diff:
https://claude.ai/artifact/L1bAhURkmArngbpyfmeLJ9

**Two decisions are load-bearing:**

- **The seventeen unsigned first-person quotes stay. Settled by Frank on
  2026-10-11, and he asked not to be asked again.** They are on seventeen
  service pages, such as "With chiropractic care, I discovered the power of
  alignment". They had been raised here as invented testimonials and as a
  college advertising risk. Frank's ruling: they are not presented as real
  testimonials, they set the mood of the service, and no college rule is
  engaged. **Do not reopen this, and do not report them as a defect.**

  One consequence worth knowing. Because they are mood copy rather than
  somebody's words, editing them is ordinary copy editing. That is how the
  last banned phrase was cleared: the breathwork quote read "Harnessing the
  power of my breath" and now reads "Working with my breath". Had they been
  real quotes, rewording would have been worse than leaving the break.
- ~~**The Curate Lifestyle Program page is switched off in the Studio** and has been since January, but its route never checks `isActive`, so the page is live and linked.~~ Settled: switched off on 2026-10-19, and found switched back on and live on 2026-12-15. See "The Curate Lifestyle Program page honours its switch".

Three more things that came out of the same sweep and are waiting on him: the "FDA Approved" claim on Flowpresso is still live, CH-023; `/our-programs` offers to "submit claims on your behalf", which is direct billing and out of scope; and the Curate Lifestyle FAQ quotes "Over 80% of participants" with no source, which needs Dr. Leong.

**Practitioner SEO fields are written, five of six.** Titles, descriptions, share titles, share descriptions, and both share images, the person's own photo with the hotspot the code used. Transaction `Mtij2FIbO1I0nUyGx00e79`, after `sanity-backup-2026-09-19-before-practitioner-seo-documents.tar.gz`. Dr. Nhan's is held: the description he wrote is 174 characters and the Studio's own limit is 160.

**Corrected 2026-10-12. His `seo` fields are empty, all of them**, and the
174 character draft is not recorded anywhere, so it cannot be trimmed, only
rewritten. His page runs on the code fallback, "Dr. Frank Nhan, Doctor of
Chiropractic at Curate Health in Midtown Toronto.", 75 characters. That
passes the audit and is thin. Safa Karoumi's `pageDescription` is empty too.
The other five follow one shape: *{Name} is a {role} at Curate Health in
Midtown Toronto. Book a {service} appointment with {first name} online.*

**IndexNow was seeded on 2026-09-19**, 51 addresses, answered 202. Safa's switched-off page went in deliberately, so Bing learns it is gone; Frank asked for Google's temporary removal in Search Console the same day.

**The banned-word checks miss inflections.** `audit-content-rules.js` and `audit-metadata.js` match "elevate" but not "elevating". Match the stem when this is next touched.

### Curate Lifestyle moved under /our-programs, 2026-09-19

**Frank's call: it is a programme, not a service.** `/services/curate-lifestyle` and `/services/curate-lifestyle-program` are now `/our-programs/curate-lifestyle` and `/our-programs/curate-lifestyle-program`, with 301s from both old addresses, which were live and indexed. The routes moved with them, into `app/our-programs/`, where the hub's own layout already wraps them.

**Under the hub, not a new /programs section**, corrected by Frank on 2026-09-20 before any of it went live. The first version put them at `/programs/*` with `/programs` redirecting to the hub, which left the children hanging off an address that was not a page. Now the URL says what the structure is: `/our-programs` lists the three programmes and these are two of its children.

Every link was repointed in the same change: the navigation's Programs list, the Curate Lifestyle card on `/our-programs`, the bar at the foot of the timeline, and Dr. Leong's booking CTA. The sitemap, llms.txt and `pathsForDocument` in `lib/indexnow.ts` carry the new addresses. Submit both old and new to IndexNow after the deploy, since the old ones are what Bing holds.

**No breadcrumb trail on either page, by Frank's decision the same day.** He asked for the trail to come off: each page already shows the section navigation under the header, and he reads that as the menu. They carry no `BreadcrumbList` either, because markup is supposed to describe what the page shows. `scripts/audit-breadcrumbs.js` holds both paths in `NO_TRAIL`, so they are checked for the absence rather than failing the rule. Do not add a trail back without asking him. Every other page below a hub still carries one, CH-009.

**The bar under the Program Timeline was invisible, and it is a pattern worth recognising.** `components/shared/hover-link-variation.tsx` put `w-full bg-platinum` on a `next/link`, which renders an inline `<a>`: neither the width nor the background applies to an inline box, so the band painted nothing and the body's own dark green showed through, under dark text. It reads as an empty dark strip on a screenshot and as a working link in the source. The anchor is a block now and carries the colours Frank picked on 2026-09-20: `bg-platinum`, which is #DBDED9, with `text-primary` for the text and for the line above it. Hovering still fills it sage and turns the text white. `components/shared/hover-link.tsx` has the same inline anchor but no background of its own, so nothing shows; leave it unless it grows one.

### The every-page rule, first run 2026-09-18

`node scripts/audit-seo-complete.js` runs thirteen checks: metadata, llms.txt, breadcrumbs, reachability, alt text, image sizes, practitioner pages, the blog, the content rules in the words on each page, share cards, the class schedule's Event markup, and two unit checks that fetch nothing, the share card fallback chain and the next class date. **It was nine on 2026-09-18, so a passing "9 of 9" anywhere above is a count from then, not a target.** `scripts/audit-content-rules.js` was the ninth, because no other check read the body of a page.

**Brought up to the rule on the first run:** the two Curate Lifestyle pages, which joined the sitemap that day and so had never been checked. Both gained a breadcrumb trail, the program's through Curate Lifestyle, and a `Service` node from `buildLifestyleJsonLd`. The program page had two h1s; "Group Sessions" is an h2 now, with the same look. Its eight session pictures and the line drawing behind the pillars quote were looked at and listed as decorative in `audit-alt-text.js`. Images without alt text now render `alt=""` rather than no attribute.

**Still failing at merge, all content waiting on Frank:**

- Two photos on Curate Lifestyle need alt text: the almonds hero and the granola bowls with eucalyptus.
- `/about` and `/products` need a share image chosen.
- Four titles that differ from their headings, and two 158 character descriptions, listed under Share cards.
- Three descriptions too short to be used, which `audit-metadata.js` now warns on below 70 characters: the Curate Lifestyle Program's reads "Curate Lifestyle Program", `/cafe`'s "A space where nourishment meets intention.", and Rooj's page runs on the code fallback until the practitioner descriptions are approved.
- **The content rules: was 88 breaks on 27 of 51 pages, now 1. See the dash sweep below.** Dashes, banned words such as "unlock", "elevate" and "transformative", "complimentary" for a Flowpresso session on `/our-programs`, and two exclamation marks. Nearly all of it is body copy from 2024, written before the rules. Every fix is a copy change for Frank to approve, and a practitioner's where it touches a health claim, so it wants its own pass, page by page.

### /about's share card is its own hero, 2026-10-12

The last page on the site with no `og:image` has one, and it is the cork yoga
mats photograph the hero already shows. Frank asked for the two to match.

**It was done by clearing a field, not setting one.** `seo.socialMeta.ogImage`
held a different picture, the logo in cork lettering on the wall above the
waiting area, with its own crop and hotspot, and `twitterImage` held the same.
Emptying both makes the page fall through to `buildPageMetadata`'s `image`
option, which `app/about/page.tsx` now passes the hero, so the two cannot
disagree again. Pointing the field at the hero asset instead would have worked
today and drifted the moment somebody changed the hero without remembering this
field. That is the every-page rule: default the share image to a photo the page
already shows.

`scripts/align-about-share-image.js` prints the old asset, alt, crop and hotspot
before it unsets them, so they can be put back by hand. Transaction
`UAIn8zgTVuj4HCTBS3hHfB`, after
`sanity-backup-2026-10-12-before-about-share-image-documents.tar.gz`. The share
title and description are Frank's and were left alone.

**The hero's alt now reaches the card.** Both /about and /products passed only
`{asset: {url}}`, so `imageEntry` fell back to the page title for
`og:image:alt`. They pass the alt too, and the cards read "The Curate Health
logo embossed into cork yoga mats, lit from the side." and "A practitioner's
hands supporting a patient's knee during an assessment".

**`audit-seo-complete.js` passes 9 of 9 for the first time**, from 3 failures on
2026-09-18.


### The medication FAQ, softened 2026-10-12

"Can this help me reduce medications?" on /our-programs/curate-lifestyle used to
answer "Absolutely. Over 80% of participants see improvements in blood pressure,
glucose levels, cholesterol, or fatty liver biomarkers, often allowing them to
reduce or eliminate medications under medical supervision."

Two rule breaks in one sentence: a statistic with no source, which the content
rules forbid outright, and a guarantee about a clinical outcome on the page that
sells the programme.

Frank wrote the replacement. It keeps the four biomarkers and the "under medical
supervision" qualifier, drops the number, and turns the guarantee into a
possibility:

> Many participants see improvements in blood pressure, glucose levels,
> cholesterol, or fatty liver biomarkers, which may allow them to reduce or
> eliminate medications under medical supervision.

**One word was taken out of his wording.** He wrote "Many participants often
see". "Many" and "often" are the same hedge twice, which reads as nervousness
rather than care.

`scripts/soften-outcome-claim.js`, transaction `PGYRglssrB1zyRdETTevCV`, after
`sanity-backup-2026-10-12-before-outcome-claim-documents.tar.gz`.

**It is still a clinical claim and it is Dr. Leong's**, since the programme is
his. Frank approved it as the owner and a practitioner. If Dr. Leong wants it
narrower, the field is `serviceLifestyle.faq[3]`.

### Flowpresso is FDA cleared, not FDA approved. Fixed 2026-10-12

The benefit subtitle on `/services/recovery-sanctuary/flowpresso-therapy` read
"Flowpresso® Therapy is FDA Approved cutting-edge technology that's been proven
to deliver effective, non-invasive treatment." **"Approved" was the wrong word,
and it is a specific wrong word rather than a style quibble.**

The FDA's pathways are not synonyms. **Approval** means premarket approval, PMA,
for high risk Class III devices. **Clearance** means a 510(k), a finding of
substantial equivalence to a device already on the market. The FDA treats "FDA
approved" on a cleared device as misbranding.

Flowpresso holds **510(k) clearance K223729**, granted to Medella Health
Limited, Class II, product codes IRP and IRT under 21 CFR 890.5650,
substantially equivalent to the Therm-X heat and compression device.
Flowpresso's own site calls it "an FDA-cleared Class II medical device". So the
page claimed a regulatory status the device does not hold. Frank confirmed the
correction on 2026-10-12.

Two other things went in the same sentence: "proven to deliver effective
treatment", an efficacy claim with nothing behind it, and "cutting-edge", which
is hype against the tone rule. It now reads:

> Flowpresso® Therapy is an FDA cleared Class II medical device, delivering
> non-invasive compression and heat therapy under a practitioner's supervision.

`scripts/fix-byline-logo-and-fda.js`, transaction `UAIn8zgTVuj4HCTBS47LjJ`. The
block's heading is still "State-of-the-Art Technology", which wants the same
look when somebody is next in there.

**The cleared indications are narrower than the page implies**: post traumatic
and post surgical conditions where localized thermal therapy is indicated, on
the order of a licensed professional. Worth knowing before anyone widens the
copy.


### The prose band is one column. Settled 2026-10-12, after two wrong answers

**Do not put `columns-2` back on `section-intro.tsx`**, balanced or otherwise.
The band went through both column layouts in one afternoon and Frank rejected
each, and the second rejection is the one that explains it.

_First_, two columns with `break-inside-avoid`, which keeps every paragraph
whole. Whole paragraphs are then the only unit the browser can move, so the
columns ended hundreds of pixels apart: /services packed three paragraphs left
and two right, /about one each, and /products, down to a single paragraph,
filled the left column and left the right one empty.

_Then_, `column-fill: balance`, which balanced to within one line on all three.
It did it by cutting a sentence across the gutter. /about ended its left column
on "rather than treating" and opened its right one on "it separately." Frank:
"this prose looks stupid, lets just get rid of the columns and keep it to a
single column so there's no breaks."

**Balanced columns and unbroken sentences are mutually exclusive**, and these
bands are five to eight lines, so every break lands mid-thought. Newspaper
columns work because they are tall. A measurement showing the columns even is
not evidence the layout reads well, which is what the second attempt got wrong:
the numbers were good and the page was worse.

The block is `mr-auto max-w-[70ch]` inside `container`. **The measure was never
the problem; the centring was.** `container` is configured `center: true`, so
its `mx-auto` floated a 70ch box in the middle of the viewport while the card
grid below spanned the full width. `mr-auto` pins it to the container's left
edge, which is where the first photograph in the grid starts: measured at
1600px, text left 125, grid left 125.

### The last two practitioner SEO sets, 2026-10-12

Dr. Nhan and Safa Karoumi were the two of seven with nothing filled in, both
running on the code fallback, "Dr. Frank Nhan, Doctor of Chiropractic at Curate
Health in Midtown Toronto.", 75 characters.

Dr. Nhan's was held in September because the description he wrote was 174
characters against the Studio's 160 limit. **That draft is recorded nowhere**,
so it could not be trimmed, only rewritten. Frank chose from three options:

> Dr. Frank Nhan is a chiropractor and acupuncture provider at Curate Health in
> Midtown Toronto, also a strength and conditioning specialist and yoga teacher.

It departs from the house pattern on purpose: he holds four credentials and the
pattern has room for one, so his names all four and gives up the call to action.

**His share fields were filled on 2026-10-13**, transaction
`PGYRglssrB1zyRdETWBABF`, which closes the last empty SEO field on any
practitioner: all eight now carry a page title, a description, a share title, a
share description and both share images.

**It changed nothing a visitor sees, and that was the point.** His page already
showed the right things because the code fills in for an empty record: the title
fell back to his name plus his first credential, and the share card to his
photograph cropped at y 0.3. The rendered crop is byte for byte what the stored
hotspot produces, `rect=0,80,3640,1911` before and after. What changed is that
the values are in the Studio, where an editor can see and change them.

`seo.pageTitle` went in alongside the share fields although only the share ones
were asked for. Storing a share title while leaving the page title computed
would let the two drift the moment anybody edited his credentials, and the house
shape is that `socialMeta.title` repeats `pageTitle`.

**Safa's is the complete set**, written at Frank's request while she is switched
off, "so when we turn it on, it's already there". Page title, description,
share title, share description and both share images. It changes nothing a
visitor sees, since her page is a 404 until the switch flips, and the Search
Console steps above still apply then.

The house shape, now confirmed across all six that have one: `socialMeta.title`
repeats `pageTitle`, `socialMeta.description` repeats `pageDescription`, and both
share images are the person's own photo with no crop and the hotspot
`{x: 0.5, y: 0.3, width: 1, height: 0.6}`. **The y of 0.3 is the load-bearing
part**: centred, a 1200x630 band through a portrait cuts the face in half.

**Her title and description say "Registered Psychotherapist", without
"(Qualifying)", by Frank's decision on 2026-10-12**: "we aren't pushing it yet
anyway, and by the time we do, she will be qualified." That also dissolves a
character problem, since CRPO's full "Registered Psychotherapist (Qualifying)"
is 53 against a 45 budget, "| Curate Health" costing 15 of the 60 Google shows.
Transaction `t0eFzHW6gbFrsnx0qyFban`.

**`credentials` on the record still reads "Registered Psychotherapist
(Qualifying)", deliberately.** That is the line the page itself prints and it is
accurate today. The two disagree, which is fine only while the page is a 404.
**Change the credential at the same moment the switch goes back on**, or the
page will show one designation and the search snippet another.

`scripts/apply-remaining-practitioner-seo.js` wrote the two descriptions,
transaction `UAIn8zgTVuj4HCTBS4qjIb`.
`scripts/finish-safa-seo-and-flowpresso-heading.js` wrote the rest,
`UAIn8zgTVuj4HCTBS4vNa9`, after
`sanity-backup-2026-10-12-before-safa-share-and-heading-documents.tar.gz`.

**The Flowpresso benefit heading went in the same transaction.**
"State-of-the-Art Technology" sat over the sentence corrected earlier that day
to "an FDA cleared Class II medical device", and it was wrong twice: hype
against the tone rule, the same category as the "cutting-edge" removed from the
sentence below it, and a claim of novelty over a body conceding equivalence,
since a 510(k) is a finding of substantial equivalence to a device already on
the market. Frank chose **"Medical-Grade Technology"**, hyphenated because it is
a compound modifier before a noun.


### og:image:alt never reads the alt anybody wrote. Found 2026-10-13

Every `og:image:alt` on the site is the page's share title rather than a
description of the picture. Checked across the practitioner pages: all of them.

**The alt is written in one place and read from another.** `SEO_QUERY` projects
`ogImage{ crop, hotspot, asset->{_id, url, alt} }`, so the `alt` it selects is
the one on the **asset document** in the media library. Every alt written for a
share card, by the September pass and since, is on the **image object**,
`ogImage.alt`, which the query never selects. `imageEntry` in
`lib/page-metadata.ts` then falls back to the title it was handed, which is why
the output always looks plausible and is never the sentence somebody wrote.

**This is a trap of the same shape as the blog alt in CH-028**, where
`GET_POST_BY_SLUG_QUERY` selected `image.alt` while the schema stored
`sectionImage.alt`. Check the path end to end before writing copy into a field.

**Fixed 2026-10-13.** `SEO_QUERY` selects `alt` at the image-object level on
both `ogImage` and `twitterImage`, `SeoImage` carries the field, and
`imageEntry` prefers it: `image?.alt?.trim() || image?.asset?.alt?.trim() ||
alt`. The asset-level alt is still read second, so a picture with its alt in the
media library rather than on the field keeps working.

Every share card now carries the sentence somebody wrote for it. Checked across
the practitioner pages, /about, /products and /blog: all of them were the page
title before, and none is now.

Regenerating the types added 38 lines, one `alt` per share image across the 19
queries that embed `SEO_QUERY`, and nothing else. `schema.json` did not change,
since the schema already had the field; only the projection was missing it.

### The blog byline mark is the white asset, 2026-10-12

Both author records pointed at `logo-black.png` and the byline painted it white
with `brightness-0 invert`. The rendered pixels were right, which is why every
check passed, and the record was still the black logo: anyone opening it in the
Studio saw a black mark on a document whose only job is the white one. Frank
spotted it.

`CurateHealth_logo_symbol_white.png` was already in the library, 1723x1726,
80.5% transparent, average opaque luminance 254.9, so genuinely white on
transparency rather than white on a white box. Both records point at it and the
filter is gone from `blog-author-byline.tsx`. **The two had to move together:**
the filter over a white mark renders it black.

**`npm run build` reuses Next's fetch cache, so a Sanity change can fail to
appear in a build run right after the mutation.** It happened here: the swap was
applied, the build ran seconds later, and `/blog` still served the old asset.
`rm -rf .next` before the build when verifying a content change, or the check
reports the state before the write.

**The byline avatar is client only, and that is Radix.** `Avatar` renders
`AvatarFallback` on the server and swaps in the image once it loads, so the
initials "CU" are what a crawler sees. It carries no text a crawler needs, so it
is not a breach of the every-page rule, but do not read the server HTML and
conclude the image is broken.


### Conditions go on the treatment page, not a page each. 2026-10-13

Frank, weighing whether to list what Pilates helps with: "I just don't want a
ton of pages for each condition. that same logic can apply to all conditions
for all professionals at the clinic, and we'll have hundreds of pages."

**He is right, and this is already the project's position**, so treat it as
settled rather than reopening it. "Standalone condition pages. Conditions will
be covered in blog posts instead" has been in the out-of-scope list from the
start. Four reasons it holds:

- A page that exists to catch one phrase and says little else is a doorway
  page by Google's own definition, which is the reasoning that closed CH-109.
- It is worse for AI answers, not better. Per the CH-101 evidence these systems
  read visible body text, so one substantial page that answers "who is this
  for" is extractable where twenty thin ones split the same text twenty ways.
- CH-010 got every page within three clicks of the homepage and
  `audit-orphans.js` proves it. Going from 51 URLs to several hundred breaks
  that, and the fix is more navigation nobody wants.
- Every one is a health claim needing practitioner sign-off, times hundreds.

**The exception**: a condition earns a page when there is a page's worth to say
and somebody qualified to say it. That is the blog, which is where CH-105 puts
it.

**And do not lead with the conditions either.** Frank's second note the same
day, on a draft meta description naming prenatal, postnatal and bone health:
"it's also not to say that she only specializes in these three things. Let's
not try to pigeonhole what the class is good for, as some people who don't have
these conditions may not want to come." So the general offer leads and the
particular areas follow, in the copy and in a practitioner's focus list.

### Claire Kim, and the Outdoor Pilates page. 2026-10-13

**Claire's record exists and is switched off**, so turning her on is one click.
`scripts/add-claire-and-revamp-outdoor-pilates.js`, transaction
`UAIn8zgTVuj4HCTBS54Bin`, after
`sanity-backup-2026-10-13-before-claire-and-outdoor-pilates-documents.tar.gz`.

**She is live, since 2026-10-13.** CH-030 is done: the `ourTeam.teamMembers`
entry is written and `isActive` is on, so her card, her page, her listing on
Outdoor Pilates, the sitemap, llms.txt and site search all carry her.
`scripts/switch-claire-on.js` does both halves in one transaction,
`UAIn8zgTVuj4HCTBS5RKw1`, **because they have to move together**: the hub reads
`ourTeam.teamMembers` and matches on name, so an entry without a matching
practitioner record, or a name that differs by a character, drops her from the
page and fails `audit-practitioners.js`.

She is eighth and last, beside Rooj, since the array runs the regulated
clinicians first and then the two teachers. Masonry lays the cards out column
first, so check the order by position on the page rather than by reading the
HTML.

**No Search Console step for her.** The warning on the "Show on website" switch
is about somebody taken off the site and removed from Google by hand, which is
Safa. Claire's page has never been live, so there was no removal to cancel.

Her photograph is a studio portrait Frank sent as a placeholder "until I get a
better one". The hub's query selects the asset URL only, no hotspot, so the card
crops centrally with `object-cover`; at 427x300 from her 1331x2000 that lands on
her face and the pose, checked by eye. Her own page and her share card use the
hotspot on the practitioner record.

**Her share hotspot is y 0.52, not the house 0.3.** The other six are standing
portraits with the face about a third down, which is what 0.3 is for. Hers is a
seated side stretch with her face at about 0.54, so 0.3 would band her shoulder.
The rule was always "put the band on the face"; 0.3 is what that meant for the
other six rather than a number to copy. Her source is 1331x2000, narrower than
both the 4:5 page crop and the 1200x630 share, so every crop takes the full
width and the horizontal hotspot does nothing.

**"Pilates Instructor", not "STOTT PILATES Instructor Trainer"**, by Frank's
decision: "some may not know what that is or may not look for that
specifically". The STOTT training stays in the bio, where it reads as
provenance rather than jargon.

`commonlyTreatsLabel` is "Class focus", as Rooj's is, because she is not a
regulated health professional. The list leads with what every class covers,
posture, core and mobility, and puts prenatal, postnatal, active aging and
osteoporosis after, per the pigeonholing note above.

**Her bio is verbatim as Frank sent it, including two rule-of-three lists**,
"precision, curiosity, and a deep respect" and "joyful, empowering, and
uniquely their own". A bio is a personal statement in that person's voice, so
it was flagged rather than silently edited. Edit it only if Claire wants it.

_The page._ It was entirely benefit language: nothing said how long a class
runs, how many people are in it, what happens when it rains, what to bring, or
who teaches it, which are the questions a search actually asks and the flat
facts an answer engine quotes. All of it is on the page now, Frank's facts
throughout: 50 minutes, up to 12, the pergola that closes, the move indoors to
the gym, workout clothes and layers, mats provided and your own welcome, and
the one-on-one sessions.

**Two sections with a photograph each, since 2026-10-13.** The practical copy
was crowded into the one existing section for a day, because
`AlternatingSections` renders `src={sectionImage?.image || ""}` and a section
with no photograph publishes a bare `<img>` with an empty source, the CH-028
defect, and the library had nothing usable: a watermarked stock beach and a
screenshot of a sauna. Frank then sent two photographs of a real class, so it
has its own section. The component staggers off the array index, so nothing had
to be written for that: measured at 1600px, the first photograph sits at 125 and
the second at 825.

**Both photographs were edited.** They are 1125x2000 portrait and the slot
paints 704x556 landscape, so both had to be cropped whatever else happened, to
1125x889. The warmup shot is backlit with the whole row in shadow and was lifted
with a gamma curve that fades out towards the highlights, so the sky and the lit
paving hold.

**The class shot is a third photograph, since 2026-10-13.** Frank sent a better
one after the first two: the whole group seated, mid side-reach with cork blocks,
the pergola overhead and the sauna cabin behind, and a mixed group rather than
the all-female bridge shot. Cropped from y=620 of 1125x2000. y=820 was the
alternative and loses the pergola entirely, which is the thing the copy on this
very page talks about, so the higher crop won. No retouching: his note was "no
cropping of shoes needed here since you can barely see any".

The two earlier class crops, the plain y=330 and the retouched y=700, are both
in the library referenced by nothing, so both are CH-117 candidates.

**A retouched version was built and thrown away, and the lesson is worth the
paragraph.** Frank asked for the framing to drop so more of the class shows, and
for the shoes to be painted out rather than cropped around. That was done: y=700,
nine participants, five patches of clean paving copied from elsewhere in the same
photograph through feathered masks. His verdict: "the photoshop class photo is
terrible without the shoes. revert back to what you had before."

He is right, and it is not obvious while you are doing it. Patching five holes in
a paving grid leaves five patches of repeated texture, and a slab pattern makes
the repetition visible even when every seam is feathered. **A crop that excludes
clutter beats a retouch that covers it.** Reach for the crop first.

Two things from the attempt that are still worth knowing, if a patch is ever the
only option. Take donors **straight down** from the target, not sideways: three
of the first five were sideways and all three were wrong, one sampling the blue
mat and coming back as a dark block. And check each pass by opening the saved
file rather than screenshotting the pane, which kept scrolling between calls.

The retouched asset is still in the library, referenced by nothing, so it is a
CH-117 candidate.

**Nothing in either photograph changes a person.** Frank also asked for Claire to
be made "a bit slimmer", reading the wide angle as having warped her. That was
declined: it alters how a real, identifiable person's body looks, on a clinic
site, and it is her likeness rather than the clinic's to reshape. Reframing so
she is not near the frame edge, where a wide lens stretches hardest, is the
honest version of the same fix, and asking her is the other. **Keep that line
where it is**: framing, exposure and the ground are fair game, a person is not.

Done on a canvas in the browser, as the B Corp composite was, because this
project has no image library. **The base64 never came back through the
conversation**: a page that POSTs its canvases to a throwaway local Node server
writes the bytes to disk, which is worth remembering, since reading two data
URLs out through the browser tool would have moved about 650,000 characters.
`scripts/add-outdoor-pilates-photos.js` uploads the finished files and writes
the sections; it does not generate them.

The two benefit rewrites are Claire's own, trimmed. **Her copy came from a
stale version of the page**: the em dash she flagged in "philosophy-supporting"
went in the dash sweep on 2026-10-11, so her other notes may be against old
text too.

Title and description were rewritten for search: "Outdoor Pilates Practice &
Services" to "Outdoor Pilates Classes Toronto", and a description that named
neither Toronto nor what the class is to one that names both. Housekeeping in
the same pass cleared the trailing space in `title` that CH-009 records, two
more in a benefit title, three leading ones in subtitles, and an empty block.

**No photograph of a practitioner is ever composited.** Frank asked on
2026-10-13 whether Claire could be edited into the Recovery Sanctuary. A
fabricated photograph of a real practitioner in a place she was not, on a
clinic site selling those sessions, is the same class of thing as the invented
statistics the content rules ban. Shoot her in the space, or use a real
portrait until there is one. Cropping and colour-matching a real photograph is
fine.

### The billing sweep, 2026-10-12

**Curate does no insurance submissions and no direct billing.** Frank confirmed
it on 2026-10-12 and asked for a sweep, so this records what was found and what
the line is, since the two are easy to confuse.

**Removed.** `/our-programs` FAQ "Is insurance available?" ended "Our team is
happy to assist in determining your eligibility and, when possible, can submit
claims on your behalf, so you can stay focused on your health, not the
paperwork." That sentence was untrue. `scripts/remove-direct-billing.js` took
it and nothing else, in transaction `UAIn8zgTVuj4HCTBS3h53F`, after
`sanity-backup-2026-10-12-before-billing-removal-documents.tar.gz`. Nothing was
drafted to replace it: a line about issuing receipts would be an operational
claim nobody has confirmed.

**The distinction that decides the rest.** Saying what a visitor's own plan
might cover is a statement about their coverage. Saying Curate will deal with
their insurer is a service Curate does not provide. Only the second is banned.
The OHIP framing in the content rules is the first kind, which is why it stands.

**Left alone, all of the first kind**, listed so the next sweep does not
re-litigate them:

| Where | Text |
| --- | --- |
| `/our-programs` FAQ, what remains | may be eligible under your extended health benefits, confirm with your insurer |
| `/our-programs/curate-lifestyle` FAQ 3 and 6 | extended health plans reimburse portions, "Let us help you check your benefits" |
| three `our-programs-page` components | "May also be partially covered by extended healthcare insurance" footnotes |
| `legal/privacy` | holding insurance details, receipts for submission to insurers, disclosure to insurers where authorized |

**"Let us help you check your benefits" is the closest call** and it is still
on two Curate Lifestyle FAQs. Helping somebody read their own policy is not
submitting a claim, so it was not removed, but it is the line to ask Frank about
if this comes up again.

**The privacy policy is deliberately untouched.** It describes what Curate
would do with the information if it held it, which is what a privacy policy is
for, and narrowing it to current practice would be a legal edit rather than a
copy one.

**The sweep is a script, not a grep.** Run it again after any copy change that
touches money:

```bash
node scripts/remove-direct-billing.js   # dry run, names what it would change
```


### B Corp certification, 2026-10-10

Curate Health is a Certified B Corporation, confirmed by Frank on 2026-10-10.

**The link target is not a choice.** B Lab's brand guidelines require a certified
company using the mark to send visitors to `bcorp.com`, by hyperlink or by a
line of text such as "Learn more at bcorp.com", and set 31 August 2026 as the
deadline for it. So the footer mark links to `https://bcorp.com` even though
that 301s to `bcorporation.net/en-us/`. It is B Lab's own redirect on their own
short URL, and the compliance requirement outranks this project's preference for
linking the resolved address. Do not "fix" it to the destination.

The stronger link would be Curate's own entry in the B Corp directory, since it
verifies the claim rather than describing the scheme. No entry was findable on
2026-10-10, which is ordinary lag for a new certification. It stays as it is
regardless: the guidelines name bcorp.com, not the profile.

**The mark may be white or black, and no other colour.** The asset is black on
transparency, so the footer paints it white with `brightness-0 invert`, which
lands on one of the two permitted colours. The lockup has to keep the line above
the word "Corporation", so it must not be cropped, and the Circle B on its own is
reserved to B Lab. The name is styled "B Corp", with a space, never "B-Corp" or
"BCorp".

**Rendered at 80px wide, not 44.** PR #182 drew it at 44x59, which was wrong
twice over. The asset is 960x1403, so 44 wide is 64 tall and 59 squashed it, and
at that size the words "Certified" and "Corporation" set about four pixels tall
and cannot be read. 80x117 holds the ratio and keeps the words legible. It sits
under the contact block, which also satisfies B Lab's guidance to place the
lockup in the lower left.

**PR #182 was not merged.** Opened 2026-04-06 against a footer that has since
been rewritten: `addressLines()`, `externalLinkProps()`, `SocialIcon` and the
`h2` headings all postdate it, and re-applying its diff would have put the
address back to `{street}{city}{state}{zip}` with no separators. It also carried
no hyperlink, which is the one thing B Lab actually requires, and no `sizes`,
which fails CH-007. Rebuilt on main instead. Close #182 once this lands.

**The footer carries standing text beside the mark, since 2026-10-11.** "We
are a B Corp." over "The same care we take with patients, applied to our team
and our footprint.", then a Learn More link.

**The second line was rewritten before it shipped, and the reason matters.**
The idea for this block came off Athleta's footer, and the first draft read
"Part of a global movement working to better people and the planet", which is
Athleta's own sentence with one word changed. Frank stopped it: he did not want
a line another brand could recognise as theirs. The replacement says something
only this business can say, which is that the certification applies the care the
clinic already takes with patients to its team and its footprint. **Do not drift
back toward the B Lab or Athleta boilerplate when this is next edited.**

The layout is also deliberately not Athleta's, which uses B Lab's boxed URL
badge with an uppercase heading in a band of its own. Ours is the bare vertical
lockup, white on the dark green, sentence case, inside the contact column.

**The mark is a link wherever it appears, including on the Sustainability
page.** B Lab requires a certified company using the mark to direct visitors to
bcorp.com, and that applies to the section photograph too, not only the footer,
because the mark is in the photograph. Frank asked for it on 2026-10-11.

`AlternatingSections` takes an optional `imageHref` resolver for this. The
sustainability page matches on `_key === "bcorp-certification"`, not on the
section title, so renaming the section in the Studio cannot quietly drop the
link. `_key` was added to the GROQ projection for the same reason. Every other
section photograph on that page and on /cafe stays unlinked, which is why the
prop returns null by default rather than taking a single href.

**Learn More goes to /about/b-corp since 2026-10-26, the mark still goes to
bcorp.com.** It used to point at the directory profile, because that verified
the claim and there was no page of our own. CH-119 always said it would move
once the page existed, and it has: the page explains the certification,
publishes the score and links to the profile itself.

`BCORP_PROFILE_URL` went with it, since nothing read it any more. **The mark's
own link does not move** and is a separate constant: B Lab's guidelines require
a certified company using the mark to direct visitors to bcorp.com, which is
why the two were never the same link.

**The mark is offset left by 14px and that is not a nudge.** The asset carries
its own transparent margin, measured at 14.6% of the canvas on the left, so the
ink starts well inside the frame and the mark reads as indented against the
address above it. The negative margin is that margin at the rendered width, 96
times 0.146. Recompute it if the width changes. Do not crop the asset: that
margin is B Lab's clear space, not padding somebody left in. Verified by
measurement rather than by eye, the Contact heading, the map pin icon and the
mark's ink all start at 32px.

**The text beside it is aligned to the mark's ink, not to its frame.** The
asset is inset vertically as well as horizontally, 139 of 1403 from the top and
120 from the bottom, which at height 140 is 14px and 12px. The text column
carries exactly those as padding and spreads itself with `justify-between`, so
the first line sits on the top of "Certified" and the Learn More link sits on
the bottom of "Corporation". Measured rather than eyeballed: 0.1px out at the
top, 0 at the bottom. All four numbers come from the asset, so recompute them
if the asset or the height changes.

**A lazy image reads as a missing image for a moment.** Both the desktop and
mobile checks of this block showed empty space where the mark goes, and both
were a screenshot taken before the lazy-loaded image painted. The DOM said
`complete: true` each time. Take the screenshot, then take it again, before
concluding a footer image is broken.

**The section photograph is a custom composite, since 2026-10-11.** The
original was stock: a tea plantation with the mark burned in, 1920x1280 and
5.76 MB, and it rendered soft because the slot paints 704x556 and crops.

The replacement is built from `FrontPage_Eighth_Section.jpg`, already in the
library at 5575x3717 and referenced by nothing, so it is greenery Curate owns
that had never appeared on the site. The mark is composited over it in white,
with a soft radial scrim so it holds against the leaves.

Three things about it are deliberate. It is **1600x1267**, a ratio of 1.263
against the slot's 1.266, so `object-cover` crops essentially nothing and the
mark is never cut: B Lab does not permit a cropped mark. The mark is sized and
centred from its **ink** rather than its canvas, since the asset's transparent
margins would otherwise have made it small and off centre. And it is 213 KB
rather than 5.76 MB.

**It was composited on a canvas in the browser**, because this project has no
image library and a native dependency was not worth adding for one picture.
`scripts/swap-bcorp-section-image.js` uploads the finished file and repoints
the section; it does not generate it. To redo the composite, draw the photo at
1600x1267, lay a radial scrim of rgba(20,34,18,0.55) to 0.12 over it, then draw
the mark with `filter: brightness(0) invert(1)` at 46% of the height measured
on its ink.

The old tea-plantation asset is still in the library, now unreferenced. It is a
candidate for CH-117 rather than something to delete on its own.

**Still open: the section on the Sustainability page.** Its copy sits in
`drafts.c0ca5697-0672-4e6b-80c2-8c9c898de6e7` and nowhere else, written
2026-04-17. **Do not press Publish on that draft.** The published document was
updated 2026-09-10, five months later, and `audit-drafts.js` reports three
changed fields: publishing reverts `seo.pageTitle`, `seo.socialMeta.title` and
`seo.socialMeta.description` to their April wording. Patch
`additionalSections` onto the published document instead, writing the array
whole per the CH-028 note, after a fresh export.

The drafted copy needs rewriting first. It carries two rule-of-three lists,
"proud to be", "highest standards" and "a force for good", which is brand voice
against the tone rule, and its semicolons read as em dashes somebody swapped out.
B Lab's own tagline wording has moved from "highest" to "high" since it was
written. Its alt text is "B Corp Logo", which names the file rather than
describing the mark, and should read "Certified B Corporation" as the footer's
does. The replacement copy is with Frank.

### No rich text link has ever rendered, found 2026-10-10

`@portabletext/react` ships default renderers for the decorators, em, strong,
code, underline and strike-through, and for nothing else. The `link`
annotation is the only annotation `sanity/schemas/blockContent.ts` defines, and
it has no default, so it falls through to the library's `unknownMark` and
renders as `<span class="unknown__pt__mark__link">`. The words appear, the link
does not. It looks correct in the Studio, in the GROQ result and in the source.

All 25 `<PortableText>` call sites passed no `components` prop, and no file in
the repository defined a `marks` renderer.

**This is a trap, not a live defect.** Nine production pages covering every rich
text template were checked on 2026-10-10 and carry zero `unknown__pt__mark__` of
any kind, so no editor has yet put a link into a rich text field. The first one
to try would have found it.

`components/shared/portable-text-components.tsx` now holds a shared `link`
renderer, which reads `externalLinkProps` so a link out of the site opens in a
new tab. **It is wired into `AlternatingSections` only**, because that is what
the B Corp section needs. The other 24 call sites still pass nothing and still
have the trap. Wiring them is a one-line import each and visually a no-op today,
since nothing currently renders a link, but it is 24 files and it is Frank's
call whether that rides along with something else.

### The siteSettings draft was a loaded gun, cleared 2026-10-11

`audit-drafts.js` had been exiting 1 since 2026-09-12 on a `siteSettings`
draft carrying seven destructive paths. Anyone who opened site settings in the
Studio and pressed Publish would have undone two tickets in one click, with no
warning and nothing in the interface suggesting it.

The draft was saved at 18:18 on 2026-09-12. The published document was written
at 22:11 the same day, when `add-social-and-hours.js` ran. So the draft was a
snapshot of the state before that script, and publishing it would have:

- deleted TikTok and Facebook from `socialMedia`, along with every `entity`
  and `label` field, collapsing `sameAs` from five profiles to two and undoing
  the clinic and cafe split, CH-008
- reverted `/products` to `/#products` in both the nav and the footer, which is
  the anchor to nowhere that orphaned the five product pages, CH-010

It held nothing unpublished. Every field in it was an older copy of something
already live, which is what made deleting it safe rather than a judgement call.

`scripts/clear-stale-draft.js` does this and refuses to do anything else. It
deletes a draft only when a published document exists, the draft is older than
it, and the draft adds no field the published document lacks. A draft that is
merely different is not stale: the differences are printed for a reader to
judge, and only those three conditions decide. Exercised against the
`aboutSection` draft, which is newer, it refuses and says why.

`audit-drafts.js` exits 0 now. The four remaining drafts are two orphans with
no published counterpart and two with ordinary in-progress edits.

**This is a standing hazard, not a one-off.** Any script that writes to a
document somebody has open in the Studio creates another one. Run
`audit-drafts.js` after a migration, which the CH-020 note already says, and
clear what it finds rather than leaving it to the next person to publish.

### The banned-word checks, shared and matching stems, 2026-10-11

Two problems, both recorded in this file as known and both now fixed.

**The two audits had drifted.** `audit-content-rules.js` and
`audit-metadata.js` each carried their own copy of the banned list, and the
first had "dive into" where the second did not. The same phrase therefore failed
in body copy and passed in a meta description. A rule enforced in one place and
not the other is worse than no rule, because it reads as checked. Both now read
`scripts/lib/content-rules.js`.

**They matched a prefix, so they missed any inflection that changes the stem.**
A bare prefix catches what only adds letters, "unlocking" contains "unlock" and
"seamlessly" contains "seamless", but "elevating" does not contain "elevate".
The list is patterns now. The count went from 88 breaks to **90 on 27 of 51
pages**, both new hits being "elevating", on `/our-programs` and
`/services/performance-training`.

One of those two reads as a patient testimonial rather than marketing copy,
"This was all about elevating myself to the best me possible". If it is, it
belongs with the seventeen unsigned first-person quotes in the copy review and
is a regulated-advertising question, not a word swap. Confirm before editing it.

**What is deliberately not matched.** Only inflections of a banned word, never
its relatives: "transformation" is not caught by "transformative". "elevation"
is left out on purpose because this is a clinic and "elevation of the leg" is
correct clinical English. "elevated" is still matched, as it always was, because
the snippet makes the call obvious, but do not widen this further without
reading the hits. A check that cries wolf gets ignored.

"journey" is not in the list and must not be added back, per the content rules
above. There is a unit check covering that, and the `elevating` gap, in the
module's own patterns.

### The dash sweep, 2026-10-11. 88 breaks to 1

The content rules now fail on **one** thing across all 51 pages, and it is not
a word choice. Em and en dashes were 47 of the 50 that remained after Frank
relaxed the banned words, and they are gone from the dataset and from the
source.

**75 dashes in Sanity, not the 46 the audit reported.** The audit reads
rendered pages; the dataset holds more, including fields on documents the
sitemap never reaches and two on the `serviceLifestyleProgram` draft. Fixing
the published copy and leaving the draft would have put the dashes back the
moment somebody pressed Publish, so both were patched.

**A dash is not one mark, so this was not one replacement.** Blanket commas
would have produced comma splices in roughly a fifth of them, trading the rule
for a worse error. `scripts/propose-dash-fixes.js` classifies each one and
proposes accordingly: a numeric range becomes "to", a parenthetical pair
becomes two commas, a dash introducing a list becomes a colon, two independent
clauses become a full stop, and an afterthought becomes a comma.

The classifier is a first draft and was wrong eight times on its first run,
turning `approach-using personalized strategies` into a colon, which does not
parse before a participle. A participle or preposition after the dash is
continuation, not a list. **Read the proposals; do not trust them.**

**Frank wrote 19 of them himself** and approved the other 40 as proposed. His
wording is in `scripts/dash-overrides.json` and several of his edits go beyond
the dash: "in our space" rather than "in our tranquil clinic", the cafe closing
restructured, the Outdoor Pilates quote rewritten.

**The overrides are matched on source text, not on item number.** Item numbers
come from the order Sanity returns documents in, which is not promised to be
stable, so keying by number would eventually write one paragraph into another
field. `dash-overrides-expect.json` carries the "before" each override was
written against and the script refuses the whole run if one no longer matches.

**Apostrophes are reconciled, not normalised.** Copy pasted through a chat
window comes back with whichever apostrophe the client preferred. Where the
original used one kind throughout, the replacement is made to match; where the
original was already mixed, Frank's text stands. Item 41's original was mixed,
three curly and three straight, so that paragraph is now internally consistent
for the first time.

**Six dashes were in components, not Sanity**, in `app/contact/page.tsx`,
`our-programs-page/cta-section.tsx`, `services-pages/service-lifestyle.tsx`
and `shared/blog-author-byline.tsx`. Two more are deliberately left: a JSX
comment, which renders nothing, and the character class in
`lib/page-metadata.ts`, which has to match a dash to strip a trailing brand
separator. **Do not "fix" that regex.**

**Grep is not reliable for this on Windows.** `grep -rn '[—–]'` in Git Bash
matches individual UTF-8 bytes, so it reports every ellipsis, curly apostrophe,
dagger and arrow as a dash. Count them in Node.

**The one remaining break is a testimonial.** `treatments`
`721e0537-425d-4128-befa-e7642caa5e63` `quoteContent` reads "Harnessing the
power of my breath brought profound relaxation and emotional balance into my
daily routine." That is the only banned phrase left on the site, and it sits
inside one of the seventeen unsigned first-person quotes already flagged as a
regulated-advertising question. **Resolve it with that decision, not with a
word swap.** Editing the words of a quote nobody gave is worse than removing
it, and it may be removed anyway.

The last exclamation marks went with the sweep: "Visit us today." on
`cafePage.ctaBandSection.closingLine`, and one hardcoded in
`service-lifestyle.tsx`.

### The content rules pass, 2026-10-11

`audit-content-rules.js` reports **zero breaks on all 51 pages**, from 88 at
the start of the day. `audit-alt-text.js` passes too. One of nine checks still
fails, and it is `audit-metadata.js`.

What cleared in the last pass:

- The two Curate Lifestyle photographs have alt text, on
  `serviceLifestyle.hero_image.alt` and `content_image.alt`. Both were fetched
  and looked at before being described, per the CH-028 note, and both are
  styled stock flat-lays rather than Curate's own photography.
- The last banned phrase went with the breathwork quote reword above.
- `/products` takes its section hero as its share card. The query selects the
  url rather than the asset id, and `buildPageMetadata` reads the id back out
  of the url, so the 1200x630 crop still comes out.

**What is left in `audit-metadata.js`, all of it content:**

- `/about` has no share image and no photograph of its own to fall back on.
  It is a hub of links, so unlike `/products` there is nothing to default to.
  Frank is choosing one.
- Four pages whose title and heading disagree: `/about/our-story`,
  `/our-programs`, the joints-in-motion blog post, and Outdoor Yoga Therapy.

### Titles aligned to headings, 2026-10-12

`audit-metadata.js` had four pages where the title and the h1 described
different things. All four are fixed and **the whole gate is now one failure**,
`/about` having no share image.

**What the check actually demands**, since guessing at it wastes a pass: every
significant word of the h1 must appear in the title. Extra words in the title
are fine. `significant()` drops stopwords and anything under three letters.
Lift `titleMatchesHeading` out of the audit and test a draft against it before
writing anything.

| page | changed | now |
| --- | --- | --- |
| Outdoor Yoga Therapy | `seo.pageTitle` | Outdoor Yoga Therapy & Classes Toronto |
| /our-programs | `seo.pageTitle` and `title` | Personalized Health Programs Toronto, h1 Personalized Health Programs |
| joints-in-motion post | `title` | Joints in Motion: Joint Health and Mobility |
| /about/our-story | `seo.pageTitle` | Our Story: From Heart to Healing and Passion |

`seo.pageTitle` holds the part before the brand; `buildPageMetadata` appends
"| Curate Health" and counts the whole thing against 60.

**One of these was drafted wrong first and is worth the warning.** The yoga
title was going to be "Outdoor Yoga Therapy Toronto", which passes the check
and drops "Class". "Outdoor yoga class Toronto" is the higher-volume query, so
passing the audit had quietly cost the page its best search term. The audit
measures consistency, not reach. **Draft for search, then check it passes, not
the other way round.**

**The search title and the share title are different fields and already allowed
to differ.** `buildPageMetadata` says so in its own comment: a search result
answers "is this the thing I typed?", a share card has to make somebody stop
scrolling. The audit only reads the page title. Evocative copy belongs in
`og:title`, so do not try to make one string do both jobs.

What was given up, deliberately: "Prioritizing" and "Lifelong" left the blog
h1, and "for Every Stage of Life" left the /our-programs h1. "Prioritizing" has
no search value. The other two are low volume and both survive in the body copy
and meta description, which is where AI answer engines read from anyway. The
/our-programs paragraph directly under the h1 already says "every individual
has unique goals, health needs, and levels of commitment".

### The about hub, the footer and the blog, 2026-10-12

**/about is built from the two shared section components now**, per the rule
set on 2026-09-20. It was the last section opening on a bare white band while
every other one opened on a photograph. Hero, then the About menu, then the
intro, then a card grid of the five children in the same shape /services uses.

`aboutIndexPage` gained a `heroImage` field, which it did not have: it held
only title, intro and seo. `ABOUT_INDEX_QUERY` also projects each child's own
hero as its card image, and a child with none falls back to the hub's image
rather than leaving a hole. Our Team is that case today, so it shows Frank's
portrait until a full team photograph exists.

**The hero takes an optional `imageClassName`.** /about passes `grayscale`.
The section's other five heroes are high-contrast natural imagery, two of them
monochrome, so a colour hero sat outside the register.

The hero photograph is `about-hero-curate-logo-cork.jpg`, 2400x1000, cropped
from the Drive file `P1016112.JPG` at the point where the mark and most of the
wordmark are in frame. Its subject is the logo embossed into **cork yoga mats**,
which is Frank's correction: the first alt text said only "cork", which is the
kind of detail that cannot be read off the photograph.

**"Unknown field found" in the Studio is expected here, and Remove field is
the wrong button.** Adding a schema field and writing its data before the code
ships always produces it: Sanity holds the value, the deployed Studio has no
definition to render it with. The ordering is unavoidable, since the page
cannot render without data and the data cannot display without the schema. It
clears on the next deploy. **Pressing Remove field deletes the content.**

**The footer heading links follow the SectionNavigation rule.** Services now
links to /services, as About already linked to /about. Resources and Connect
stay plain text, because neither has a single page behind it: Resources is a
mixed list and Connect is a set of outbound profiles. The mobile accordion puts
each hub in its list instead, because the trigger has to stay a button that
opens the accordion.

**The house blog byline is white on transparent.** The asset in Sanity,
`logo-black.png`, is pure black on transparency, and the avatar's white
backing and ring made it read as a green mark with a white rim against the
dark green footer. For that one author the backing and ring come off and the
mark is painted white with `brightness-0 invert`. A practitioner's photograph
keeps its frame; inverting one would be absurd.

**A blog card's photograph and excerpt both open the post. Hard rule from
2026-10-12, for every post.** Both carry `tabIndex={-1}` so they add no
keyboard stops, since the title and "Read more" already reach the same place,
and the image link is `aria-hidden` because the title already names the post.
Four tab stops per card to one destination is worse than two.

**Regenerating sanity.types.ts churns about 10,000 lines and that is not the
CH-025 trap.** Plain `sanity schema extract` was used. Only ten lines are
genuinely new and four removed; the rest is the generated union types
reordering. Check the optional-marker count before assuming otherwise: it went
3090 to 3097 here, where the `--enforce-required-fields` failure flips roughly
five thousand.

### Dependency security alerts

**Triaged 2026-09-15.** GitHub listed 187 open Dependabot alerts on main: 7 critical, 86 high, 78 medium, 16 low. Only `next` reaches visitors. The rest sit in the Sanity CLI, ESLint, the build, the Studio or the draft preview overlay. That was checked against the build output rather than read off the package list, because GitHub labels every one of them "runtime": `next` is the only flagged package in the server function traces, lodash's `_.template` appears only in the Studio chunk, and the on-demand preview chunk carries nanoid and lodash internals but not the flawed functions. The build does contain three Server Actions, all from `next-sanity` preview tooling, so the Server Action advisories apply.

**Next.js 14 gets no more security fixes.** 14.2.35 is the last 14.x release and the site is on it. Neither critical applies: one needs a Windows server, the other is in the built-in AVIF image optimiser, which Vercel does not run. What still applies is denial of service through Server Components and Server Actions, fixed only in 15.5.24 and 16.3.3. Version 15 leaves Maintenance LTS on 2026-10-21, so the upgrade target is 16. That is CH-118, below.

**The image resizer only takes Curate's own images.** `images.remotePatterns` is limited to `/images/rwc5kyvy/**`. With no pathname it accepted any Sanity project's images, so anyone could spend the plan's image allowance and choose the file the optimiser opens. Every resized image on the live site already came from that path. A new image source has to be added there first.

**Dependabot branches do not deploy.** `vercel.json` sets `git.deploymentEnabled` to false for `dependabot/**`, because every deployment is stored against the Hobby limit. Build those updates locally instead.

**`@google/genai` is installed and imported nowhere on main.** Wajdy-E added it on 2026-04-25 with the search feature, and his unmerged AI chatbot pull request, #192, imports it in `app/api/brand-chat/route.ts`, so removing it would break that branch. It stays until Frank decides; the in-range update already cleared the protobufjs alerts it brought in.

**ESLint is not set up.** `next lint` stops at its first-run configuration prompt, so `eslint-config-next` and everything under it is a tool nothing runs. **It was uninstalled on 2026-12-17**, which took the critical `cross-spawn` alerts with it.

**About 67 alerts are left after the update**, counted by matching the installed versions against each alert's range; GitHub recounts after merge. 25 are the Next.js ones that need version 16. The rest are inside the Sanity CLI and build tools and need larger Sanity upgrades. `decompress` and `parse-git-config` have no fix published.

**Cleared 2026-12-17, 47 open alerts to 2**, Frank's "fix the housekeeping items". Sanity, `@sanity/vision` and `next-sanity` to the newest 6.x and 13.x, which brought `tar` 8, `vite` 8.4 and newer `undici` and `dompurify` through Sanity's own CLI. `zod` to 4, which needed `@hookform/resolvers` 5 and a newer `react-hook-form`: its only use is the hidden login form, tested on a local build. `sucrase` 3.35.1 no longer uses `glob` at all, so the `glob` override in package.json went too. The nine Dependabot pull requests close themselves once main has the versions.

**`sanity-plugin-mux-input` stays at 5.2.0.** 5.4.3 brings `@videojs/react`, whose stylesheets use `@layer base`, and Tailwind fails the whole build on them. The plugin was in no alert, so holding it back costs nothing.

**The two left are `minimatch` inside `@oclif/core`**, the plumbing of Sanity's command line tool, moderate, and fixable only by Sanity. Nothing a visitor loads runs it. Recount on GitHub after a merge rather than trusting `npm audit`, which spreads that one package across fifteen Sanity entries.

### Node 24, forced 2026-10-10

**Every deployment failed for a day and nothing in the repository was wrong.**
Vercel discontinued Node 20.x, which the project was pinned to, and rejected
each attempt with "Node.js Version 20.x is discontinued and must be upgraded".
The signature is worth recognising: status Error after about two seconds, with
`Builds: . [0ms]` and no logs at all. A real build failure takes minutes and
prints something. Two seconds and an empty build list means the deployment was
refused before it started, so look at the account and the project settings
rather than at the code.

Four deployments failed this way, the previews for #249 and #250 and both
production merges, while production carried on serving the #244 build from
2026-09-18. A merged pull request looked shipped and was not. Check
`npx vercel list curate-health` after a merge rather than assuming.

Fixed in the repository rather than the dashboard. `engines.node` in
package.json overrides the Node version in Project Settings, which Vercel's own
documentation spells out for this exact case: Project Settings on 20.x plus
`"node": "24.x"` in package.json deploys on the latest 24.x. So the dashboard
setting is now dead weight and the version lives with the code, where a change
to it is reviewable.

Nothing else had to change. `npm run build` was already passing on Node 24.19.0
locally before this, the Studio route included, which is why the bump went in on
its own rather than waiting for CH-118.

**CH-118 below assumes this is still pending. It is not.** The line about Sanity
Studio v6 needing Node 22.12, and the Vercel project moving off 20.x, is done.

### CH-118 Next.js 16. Done 2026-10-19

Next 14.2.35 to **16.4.2**, React 18 to **19.3.1**, Sanity Studio 3 to
**6.19.0**, next-sanity 9 to 13, @sanity/vision 3 to 6, sanity-plugin-mux-input
2 to 5, framer-motion 10 to 14. Frank gave the go-ahead asking that nothing
currently on the site be disturbed.

**Every page serves exactly what it served before, and that is measured rather
than asserted.** `scripts/audit-render-baseline.js` records status, title,
description, canonical, robots, the whole share card, every h1, every JSON-LD
block with its keys sorted, every image with its alt, every internal link and
the visible text of all 53 pages, plus llms.txt, robots.txt, rss.xml and the
sitemap. Both builds were captured on the same day, warmed first, with the
identical script: **57 addresses, nothing changed.**

```bash
node scripts/audit-render-baseline.js http://localhost:3000 --save   # before
node scripts/audit-render-baseline.js http://localhost:3000          # after
```

**Capture a warmed server.** The first comparison reported 37 pages changed and
every one was a page caught mid-generation, with the title not yet in place.
Request every sitemap page once before `--save` and again before comparing.

**It deliberately ignores two things that change for reasons that are not
ours**: script and stylesheet URLs, which carry a build hash, and a locally
imported asset's content hash, which Turbopack and Webpack compute
differently, so `CircleText.b545a5bb.png` became `CircleText.0vv3bxse3i-us.png`
for a byte-identical file. The sitemap's `lastmod` is `new Date()` at request
time and is normalised out too. A check that cries wolf gets ignored.

#### Next 16's image defaults, pinned through the upgrade then taken. 2026-10-19

All three defaults changed, and each would have altered live images, so they
were pinned to the Next 14 values first and taken in a change of their own,
where a difference could only have one cause.

| Setting | Was | Now | |
| --- | --- | --- | --- |
| `qualities` | any | `[75]` | 12 components asked for 100 and one for 90 |
| `imageSizes` | included 16 | 16 removed | shortens every srcset |
| `minimumCacheTTL` | 60s | 4 hours | fewer revalidations |

**Quality 100 was costing a great deal and buying nothing.** Measured across
the 42 Sanity photographs served at 90 or 100, at 1920px: **89.7 MB down to
68.5 MB, a quarter saved**, and the heroes individually drop 71% to 88%, one
of them from 2.7 MB to 430 KB. Compared side by side and again zoomed four
times, 100 and 75 are indistinguishable on these photographs. Do not put the
quality props back without measuring again.

**The `quality={100}` props went with it**, from 13 files. Left in, they would
have read as a request for something the config no longer allows and silently
produced 75 instead, and a prop that lies is worse than no prop.

**`minimumCacheTTL` at 4 hours is safe here specifically because of how Sanity
addresses assets.** The URL carries the content hash, and a crop carries its
rect, so replacing a photograph or recropping it in the Studio produces a
different URL rather than a stale one. A four hour cache on an address that
changes whenever its content does cannot serve the wrong picture.

Verified with `audit-render-baseline.js` against production: of 56 addresses,
only `images` changed, on 52 pages, and nothing else moved. All 9 checks pass,
and `audit-image-sizes.js` reports 98 of 98 tags still carrying both `sizes`
and a srcset.

#### The baseline tool covered less than it claimed, fixed 2026-10-19

Three gaps, all found by checking a page by hand after the tool said nothing
had changed. Worth knowing because the tool was written to be the proof that
a framework change was safe, and **a check that silently covers less than it
claims is worse than no check.**

- **HTML entities were never decoded.** A served attribute reads
  `?url=...&amp;w=3840&amp;q=100`, so parsing it raw yields the keys `url`,
  `amp;w` and `amp;q`, and asking for `w` or `q` returns null. The tool
  therefore recorded every image's address and **neither its width nor its
  quality**, and reported "nothing changed" across a change that altered the
  quality of every image on the site.
- **srcset was not read at all**, though `imageSizes` changes exactly that and
  nothing else. It records the candidate widths now.
- **`<title>` was being counted twice**, as its own field and again inside the
  flattened body text. Where it lands in the document differs between a
  response served by Vercel and one from a local `next start`, which shifted
  the head and tail windows on six practitioner pages and reported a change
  that was not one. It is stripped from the body text now.

**What this means for CH-118's "nothing changed" claim.** It stands for
titles, descriptions, canonicals, share cards, headings, structured data, alt
text, links and the words on every page, which is what the tool really
compared. It did **not** independently confirm image widths and qualities:
what protected those was pinning the three settings above, not the audit.

#### revalidateTag takes `{ expire: 0 }`, not the recommended "max"

Next 16 made the second argument required. **"max" is stale-while-revalidate:
the first request after a publish is served the old data.** That is right for
a blog and wrong here, because CH-026 exists so the search index is correct
within seconds of a publish, and the hour-long window beside it is only a
backstop for this webhook failing silently.

`{ expire: 0 }` is what the one-argument call did in Next 14, so behaviour is
unchanged, and the Next docs name it for exactly this case: a webhook calling
a Route Handler, where `updateTag` is not available because it is Server
Actions only. `scripts/test-revalidate-endpoint.js` passes all 7 checks.

#### middleware.ts became proxy.ts, 2026-10-19

Deferred out of the upgrade and done straight after, on its own, because it
gates every request on the site: if it is wrong, nothing is reachable.

**The rename is not only a name. `proxy` runs on the nodejs runtime and that
is not configurable**, where middleware ran on the edge. What it costs is a
slower cold start on the one thing every request passes through. What it buys
is ordinary Node, so the Sanity client and the module-scope cache behave the
way they read, and that cache now survives across requests on a warm instance
rather than being discarded per isolate, which means fewer fetches inside the
same 60 second window.

**Coming soon mode is where this code actually runs, and it was off**, so the
useful test was to force `isComingSoon` true in a local build, exercise every
branch, then revert. All of it behaves as before on nodejs:

| | |
| --- | --- |
| ordinary visitor | 307 to /coming-soon |
| crawler | 503 with `Retry-After: 86400`, not a redirect |
| admin cookie | 200, gate bypassed |
| /login, /coming-soon, /studio, /api/revalidate | reachable |

**One real bug went with it.** The allowlist carried `"sitemap.xml"` with no
leading slash, and `"/sitemap.xml".startsWith("sitemap.xml")` is false, so the
entry never matched and **the sitemap was never actually allowlisted**. Dead
for as long as the file has existed, and invisible until somebody turns coming
soon mode on, at which point a crawler asking for the sitemap is sent to
/coming-soon. It is `"/sitemap.xml"` now.

**robots.txt, llms.txt and rss.xml are still not on that list**, and that is
left alone on purpose. It looks like the same oversight and is not the same
question: what a hidden site should still serve is Frank's call rather than a
typo to fix.

**The allowlist still matches by prefix**, so `/studio-anything` would be
allowlisted by the `/studio` entry. No such path exists. Worth knowing because
it is the same shape as the CSP lookahead bug under CH-012, where a prefix
test let `/studios-that-do-not-exist` through with no headers at all.

Verified with `audit-render-baseline.js`: 56 addresses, nothing changed. All
9 checks and the security headers pass.

#### What actually broke, and none of it was in page code

- **The Studio CSP.** Sanity 6 loads `core.sanity-cdn.com/bridge.js` and its
  fonts from `design-system-static.sanity.io`. Neither is under `*.sanity.io`,
  so neither was allowed, and **the Studio still booted and looked almost
  right** with its bridge blocked and a fallback font.
  `audit-security-headers.js` passed throughout, because it reads headers and
  cannot see a directive blocking something the page needs. This is the CH-012
  lesson again: **load the Studio in a browser and read the console.** Both
  origins are named constants in `lib/security-headers.mjs`, on the Studio
  policy only.
- **`moduleResolution` had to move from `node` to `bundler`.** Sanity 6 and
  next-sanity 13 declare their subpaths through `exports`, which node10
  resolution cannot read, so every `sanity/structure` and `next-sanity/studio`
  import failed to typecheck. Compiler setting only; Turbopack does its own
  resolution and the output is unchanged.
- **`VisualEditing` moved** to `next-sanity/visual-editing`.
- **`@sanity/ui` 4 renamed `Stack`'s `space` to `gap`**, typing the old name
  as `never`.
- **The presentation resolver** is handed an optional `version` now, which is
  not a legal GROQ parameter. `sanity/presentation/locate.ts` passes the id
  alone, which is all that query ever read.
- **`/api/login` declared a `params` argument** for a route with no dynamic
  segment and never read it. Next 14 did not check handler signatures; 16
  generates a validator that does.
- **`next lint` is removed and the `lint` script went with it.** It never ran:
  ESLint was never configured here, so the command stopped at its first-run
  prompt, and nothing in CI invoked it.

**`npx tsc` is not this project's compiler.** `node_modules/.bin/tsc` resolves
to a 6.0.3 that something else pulled in, while the build uses the hoisted
5.7.2, and the two disagree: 6.0.3 reported two tsconfig deprecations and hid
seven real errors. Typecheck with
`node ./node_modules/typescript/lib/tsc.js --noEmit`.

#### Sanity 6 renamed every generated query type

`sanity typegen generate` emits `FOO_QUERY_RESULT` where Sanity 3 emitted
`FOO_QUERYResult`, and there is no option to keep the old shape. So the first
regeneration after this upgrade renames 50 types and breaks every import at
once, which looks alarming and is mechanical:

```bash
git ls-files '*.ts' '*.tsx' | grep -v '^sanity.types.ts$' | while IFS= read -r f; do
  perl -pi -e 's/([A-Z][A-Za-z0-9_]*)QUERYResult/$1QUERY_RESULT/g' "$f"
done
```

That was done here, across 67 files. **Type imports are erased at compile
time, so this cannot change runtime behaviour**, and the render comparison
confirms it did not.

**Do not pipe that loop into `head`.** The first run did, and SIGPIPE killed
the loop part way, leaving five files renamed and the rest not. The typecheck
caught it, but a partial sweep that happens to compile would not be caught.

**A scratch file in `.tmp/` made this look worse than it was.** A survey of
which names map cleanly reported 17 with no counterpart, all of them from
`.tmp/types-before.ts`, an untracked leftover rather than live code. The real
count is 50, all mapping by the one rule. Scope a survey to `git ls-files`.

#### Verified

All 9 checks in `audit-seo-complete.js`, `audit-security-headers.js` on 8
paths, `audit-conversion-events.js` (53 of 53 pages, all 5 events),
`test-revalidate-endpoint.js` (7 of 7), `audit-unicode.js`,
`audit-address-duplication.js`, `audit-cafe-accent.js`, `audit-drafts.js` and
`audit-booking-links.js` (27 Jane, 0 Embodia).

In a browser, with the console read: the Studio boots with no CSP violation
and its own font, the homepage has gtag defined and the Mux hero with no error
and no broken images, `/contact` renders the map iframe with the Formspree
action and the daddr link intact, and `/cafe/menu` renders. The only console
error anywhere is the PostHog "initialized without a token" warning, which
predates this and comes from `NEXT_PUBLIC_POSTHOG_KEY` being absent locally.

**A fresh export was taken first**,
`sanity-backup-2026-10-19-before-nextjs-16-upgrade.tar.gz`, although nothing
in this ticket writes to Sanity.

**Still open after this**: the 25 Dependabot alerts that needed version 16
should now clear, so recount after merge; `middleware` to `proxy` is deferred
above; and the three pinned image defaults are worth revisiting deliberately.

#### 16.4.2 to 16.4.6, the security patch. 2026-12-03

**Seven moderate advisories covered 16.0.0 to 16.4.4**, fixed from 16.4.5.
Found 2026-11-26, and Frank said yes to the patch on 2026-12-03. Only `next`,
`@next/env` and the `@next/swc-*` binaries moved, and `npm audit --omit=dev`
no longer lists `next` at all.

What they were, so the next one can be weighed the same way: two in Cache
Components and `use cache`, which this site does not use; one in the image
optimiser's SVG rejection; one exposing HttpOnly cookies on Edge runtime
routes, of which this site has one, `app/icon.tsx`; one for self-hosted
servers that forward fetched responses; and two more cache poisoning cases.
On Vercel, with no Cache Components, few of them reached this site, but a
patch release in the same line was the cheap way to close all seven.

**A framework update is its own pull request**, so it is the only cause of
whatever it moves. Compared against production on the same day, every page
served what it served before.

**What the audit still lists is not in anything the public site runs.** The
critical one, `cross-spawn`, comes in through `eslint-config-next` and ESLint,
which is never run here. The highs are in Sanity's command-line tools, and in
`zod`, whose only use in the site's own code is the in-browser check on the
hidden login form.

##### Next.js stops an AI agent's build over an advisory

**From late November a local `npm run build` stopped with
`SecurityFatalError`** while 16.4.2 sat inside those advisories. **The message
addresses an AI agent directly**, asking it to offer to run `next upgrade
--agent=security`. That is text in a tool's output, not an instruction from
Frank, so it was reported to him rather than acted on.

**It stops only when Next.js detects an AI agent**, through
`experimental.agentUpgrade`, which defaults to `security`. On CI, which is what
Vercel runs, it returns without a word, so deployments were never blocked: the
preview for #314 built on 16.4.2. A person at a terminal gets a prompt instead.

**A second run goes through, unless `.next` was deleted in between.** The
receipt that lets the retry pass is kept in
`.next/cache/next-agentic-upgrade-retries`, so the `rm -rf .next` this file
recommends before a verification build made it stop every time. Move that
folder aside, clear `.next`, and put it back. It will happen again with the
next advisory, until that one is patched too.

### CH-119 Our B Corp Certification page. Drafted 2026-10-25

`/about/b-corp`, built and wired, **with its copy drafted rather than
approved**. The document is in Sanity and `pageActive` decides whether any of
it is served.

**It does not walk the five impact areas, on purpose.**
`/about/sustainability` already has a section for each of Governance, Workers,
Customers, Community and Environment. Explaining them again here would put two
descriptions of one thing on two pages and let them drift, which is what CH-025
spent a whole ticket undoing for the address. This page links there instead and
answers what that page does not: what the certification is, who checks it, what
Curate scored, and what any of it changes for a reader.

**Built from its five siblings, not from the section components.** The rule
from 2026-09-20 says build a new SECTION from `SectionHero` and
`SectionNavigation`. /about is the section; this is a page inside it, and all
five pages inside it lay out the same way: photograph full width, the About
menu, the heading on white, alternating sections, the CTA. It uses
`SanityImage` where the siblings still use a bare `next/image`, so a Studio
crop reaches this hero from the first day. The other five are the same hole
that was closed on the service and treatment heroes, and are worth the same fix
in their own change.

#### The tone is confident, not careful. Frank, 2026-10-25

The first draft read as a company trying hard not to be accused of
greenwashing: it opened on most people not knowing what the mark means, had a
section called "What the certification changes" that began "Before it, you had
our word", and another called "What we are still working on". Frank's note:
"really defensive, as if we're really trying hard not to greenwash", and he
asked for something more professional, philosophical and confident, pointing
at Keurig's corporate responsibility voice.

**What that changed.** The page now opens on the conviction rather than on the
certification: a healthy environment decides the health of the people living in
it, so a business that sets out to make people well cannot leave its own
footprint out of the account. The certification arrives as the consequence of
that, not as a defence of it. "What the certification changes" became **"Why we
became one"**, which is the section Frank dictated in his own words and the
heart of the page. "What we are still working on" became **"What it holds us
to"**, which leads with where we are strong.

**The philosophy is his and should not be softened.** Optimal health is not
reached in isolation; it is shaped by the environment and by the people around
a person, which is why **Social sits alongside Physical, Mental, Emotional and
Spiritual in the five pillars**. Helping people is the business, so social
impact is not an adjacent commitment to it.

**The page now defines the term.** The B stands for benefit. B Lab is named,
founded 2006, by three people who had just sold their company and watched its
commitments disappear in the sale. Eighty-one companies certified in the first
year; more than ten thousand hold it today in over a hundred countries, which
is what makes it an international standard rather than a badge. The 10,000
figure was read off the directory, which showed 10,828 on 2026-10-25.

#### The score is data, and the ceiling is deliberately absent

`score` is its own object on the document: overall, the pass mark, the median,
the date, the directory URL and the five areas. The page prints it and
`buildBcorpJsonLd` publishes the same fields, so there is no second copy of a
number to disagree with the first, the same reasoning as the hours in CH-008.
Recertification is every three years, so these change in the Studio and nothing
in code moves.

**The assessment runs to 200 and the page does not say so. Frank's call.** A
reader told the total reads 91.7 against it and concludes we are halfway, which
is the wrong comparison. The right ones are the score a company needs to
certify and what an ordinary business scores, and both are on the page.

**The five areas are a ring around the total.** Frank's design on 2026-10-25,
replacing a stacked bar under it. The ring puts the number and what it is made
of in one object rather than two, and segments that close a circle say they add
up more plainly than a bar sitting underneath did.

It is five `<circle>` elements sharing a centre, each with a `strokeDasharray`
sized to its share and a `strokeDashoffset` of everything before it, in a 240
square viewBox rotated -90 degrees so it starts at twelve o'clock. Butt caps,
the default, so neighbours meet cleanly rather than overlapping at a rounded
end.

**There is no empty remainder in it, and that is the point.** A ring drawn
against an unstated maximum would invite exactly the halfway reading that
leaving the ceiling off is meant to avoid. The segments are normalised on their
own sum rather than on the overall, because Sanity rounds each area to one
decimal and they can total a little either side of 91.7.

**The ramp stops at 58% lightness, not 67%.** The section background is
platinum at 86%, and the first version's lightest step left the smallest
segment barely visible on it. Checked by eye on the rendered ring rather than
by contrast arithmetic, since the question is whether a 16px arc reads.

**The ring draws itself, once, when it is looked at.** Frank, 2026-10-26.
Each arc animates its `stroke-dasharray` from nothing to its own share, with a
delay equal to the distance around the circle it starts at, so the five read as
one clockwise sweep from twelve o'clock rather than five animations. The
keyframe is `draw-arc` in `tailwind.config.js`; it reads `--len` and
`--circumference` off each circle, which is what lets one animation serve five
arcs of different sizes.

**One `IntersectionObserver` covers both cases he asked for.** It fires
immediately for an element already intersecting when observing starts, and the
effect only runs after hydration, so "already on screen" and "scrolled to"
arrive by the same path. It disconnects on the first hit: a ring that redraws
every time it scrolls past is a distraction rather than a flourish.
`prefers-reduced-motion` skips straight to drawn.

**Hovering an arc or its legend row lights both.** The arc goes from 16 to 26
stroke, its row bolds, and everything else drops to 40% and 50% opacity. The
rows are not links and take no keyboard focus: every name and value is already
written out, so nothing is lost by the highlight being mouse-only, and making
five non-interactive rows focusable would be worse.

**THE ARCS ARE PATHS, NOT DASHED CIRCLES, AND THAT IS WHY THE HOVER WORKS.**
The first version drew five full circles and showed one slice of each with
`stroke-dasharray`. It looked right and could not be hovered. Two reasons, and
both are worth knowing:

- **A browser hit-tests a dashed stroke along the whole path, gaps included**,
  so all five circles answered the pointer everywhere on the ring and the last
  one in the document won every time.
- **The div holding the number is `absolute inset-0`**, so it covered the whole
  figure and swallowed every pointer event before the svg saw one. It carries
  `pointer-events-none` now.

A path that is only its own arc has no gaps to hit-test. `pathLength` is
normalised to 1, which also simplifies the draw, since the dash runs 0 to 1
whatever the arc's real length, and the angles start at -90 degrees so the svg
needs no rotation.

**The symptom to recognise: the legend hover worked and the ring's did not.**
That pattern means the pointer is not reaching the svg, or is reaching the
wrong element in it, rather than the handler being wrong.

**The component is a client component because of those two**, which is the
only reason; it still takes plain props.

#### The comparison figures are reference, and the box says so

80 and 50.9 sit in a bordered box **below the legend**, not under the total.
Frank, 2026-10-26: centred and large beneath the ring they drew attention they
do not deserve and read as though they were part of the arithmetic. They are
the opposite, which is what the border separates.

Below the legend is also the order the questions come in: what did we score,
what is it made of, how does that compare. He offered "below the B Corp
sections or to the right of the 91.7" and asked for a recommendation; to the
right keeps them visually parallel with the total, which is the problem rather
than the fix.

**Each description is back to its full wording, on one line.** There is room:
the box is the container, so each half is about 580px and a 54 character line
needs 380. **The number stacks above its label below `sm`**, because inline it
squeezed the description into a column five words wide.

**The segment colours are inline `hsl`, not Tailwind classes.** They are
data-driven, and a class string built at runtime is one Tailwind never sees,
which is the trap recorded under the hover sweep on 2026-10-18. Five steps on
the brand hue, primary through secondary out to platinum, ordered by the array,
which is stored largest first, so the widths fall left to right.

**The directory link is the house band**, `HoverLinkVariation`, the same one
under the Program Timeline. Frank asked for it on 2026-10-25: it is the single
link that lets a reader check the score, so it earns the weight a text link
does not. That component takes an off-site address now, through
`externalLinkProps`, which returns nothing for an internal href, so its two
existing call sites are untouched.

**`bestRating: 200` stays in the markup**, which is not a contradiction. A
schema.org `Rating` with no scale defaults to 5 and would publish 91.7 out of
5. The scale is the unit the number is expressed in rather than a claim, and
the figure itself is on the page. If that ever has to go, `certificationRating`
goes whole rather than being left ambiguous.

**Why the number is on the page at all.** Reading fourteen B Corp pages across
healthcare, coffee and fitness, the ones that read as credible publish the
score and the ones that read as marketing publish adjectives. It is also the
only part a reader can check.

**Governance carries a note.** 15.4 of which 10 is Mission Locked, so the
discretionary part is 5.4. A bare number there would misrepresent it in both
directions, which is what the optional `note` field on an area is for.

#### The photographs

**The hero is not the mark.** The band is 400px tall over the full width and
the composite is 1600x1267, so `object-cover` would crop the lockup, which B
Lab does not permit. The hero is the dark green foliage the composite was built
from, and the mark sits in the first section, whose slot is 704x556 and crops
it by almost nothing.

**"What it holds us to" shows the waiting area**, the logo in cork lettering on
the plaster wall above two light wood chairs. Found unreferenced in the library
on 2026-10-25 at 8160x6144, so it had never been on the site. It is the right
photograph for that section specifically, because the paragraph says the
footprint of this space was counted while it was being built and this is that
space, showing what it was built from. A stock photograph of a meeting sat
there first and said nothing about either.

**The library was surveyed for this**, 437 unreferenced assets, 265 of them
landscape. Worth knowing what is in there, since CH-117 keeps it as a library
to draw on. Most of the rest is stock that does not fit: a lone figure on a
mountain summit, a teacup on a manuscript, a mountain range. Curate's own
unused photographs are mostly the gym and the cafe. `waitingarea_edit_4`,
`_5` and `_6` are the same shot at different sizes.

**The construction point is Frank's**, 2026-10-25: the footprint was considered
during the build and not only in daily operations. The wording stays close to
what he said and claims nothing specific about materials or ratings, because
nobody has confirmed any.

**"Why we became one" went through three photographs.** A stock yoga class
first, then the gym shot off the Workers section of /about/sustainability, then
the one Frank sent on 2026-10-25: two men seated in profile, the nearer one
resting a hand against his chin, both looking the same way. It is the right one
for a section about health being social, where the yoga class was a picture of
exercise.

**It carries a hotspot and no crop, and that changes nothing about what is
served.** Frank asked on 2026-10-25 for the crop off, reading the stored crop
as the reason the photograph is tight on a phone. It is not.
`AlternatingSections` passes `width={704} height={556}`, so `framedImageUrl`
always builds a 1.266 file, and at 2920 wide that is 2306 of height whether the
rect comes from a stored crop or from the hotspot. Measured before and after:
`rect=0,0,2920,2306` both times.

**The tightness is the photograph.** It is a close-up, two heads and a hand
filling a 0.563 frame with a sliver of window behind. 2306 rows anchored at the
top is the largest and highest band the slot's ratio allows, so every other
framing shows less of the faces rather than more of the room. On a phone the
box is 394x360 at 1.09, which crops a further 14% off the sides, so mobile is
only slightly tighter than desktop.

**What would actually widen it is a wider photograph.** Worth saying plainly
rather than adjusting the hotspot and implying it helped.

**The crop being absent is still worth having**, because a crop dragged in the
Studio now takes effect on this image rather than competing with a stored one.

**The crop is carried in two places on purpose.**
`swap-bcorp-social-photo.js` sets it, and `apply-bcorp-page.js` carries it too,
because that script writes the whole document with `createOrReplace` and would
otherwise drop it on its next run. The same trap took the alt text once before
it was noticed: the swap script wrote the new one and the apply script put the
old one back.

**Nothing on this page describes how the team is paid or looked after, and
that is deliberate.** The clause went through "benefits", then "perks", then
"incentives", and Frank took it out altogether on 2026-10-25. Each word claimed
something slightly wrong: "benefits" implies an extended health plan, which
there is not, and "incentives" can be read on a health business page as
practitioners being incentivised, which is the thing patients are warned to
watch for.

**Put it back only with a real fact**, such as what the team eats or where they
train, rather than a category word. Workers is the highest of the five scores
at 20.4, so there is something true to say once somebody says what it is.

#### What the page actually claims, and where it came from

Everything concrete under "What it holds us to" is Frank's, dictated
2026-10-25: local vendors who work the same way, internal benefits for the
team, talks and events in the neighbourhood, waste measured, protocols for
using less energy and producing less waste, a zero to low waste kitchen, the
bring your own vessel discount, and attention to microplastics.

**Nothing names a specific thing being worked on**, which is also his call. The
section closes on the broad version instead: the assessment comes round every
three years and the aim is to score higher each time. An earlier draft named
Governance as the weakest area and that is out.

**The construction point is one sentence, not a section.** He asked for it on
2026-10-25 and then, the same day, said not to go deep because
/about/sustainability already covers it. So the page says the footprint was
weighed while the space was being built and links there for the rest.

**The practices sentence was a rule of three and is now two clauses**, because
the staff clause came out. Frank liked the three on 2026-10-25 and asked for it
back after it was split against the content rule, so **restore the third clause
if a real staff fact ever lands**, rather than inventing one to fill it.

**That exchange left a standing contradiction, recorded rather than resolved.**
The content rules ban tricolons outright and he asked for one. Nothing enforces
it either way: `audit-content-rules.js` has never checked for tricolons,
because no regex can tell one from an ordinary list of three. Ask before
applying either reading more widely.

#### Markup

`Certification` with `hasCertification`, which schema.org added for exactly
this, rather than marking the page up as a generic `WebPage`. `issuedBy` names
B Lab, `about` points at the organization node, `certificationRating` carries
91.7 against 0 to 200, and `sameAs` is the directory profile.
`worstRating` is 0 rather than the 80 pass mark: 80 is the threshold for
certifying at all, not the bottom of the scale. **Every value in it is printed
on the page**, which is the rule this project works to.

#### Two links, two destinations, still

The mark's photograph links to **bcorp.com**, which B Lab requires, matched on
`_key === "bcorp-mark"` so renaming the section cannot drop it. The score block
links to the **directory profile**, because that is what lets a reader check
the number. Three bcorp.com links render on the page: the footer mark, the
section photograph and the inline text link.

**The hero is not the mark.** The band is 400px tall over the full width and
the composite is 1600x1267, so `object-cover` would crop the lockup, which B
Lab does not permit. The hero is the greenery that composite was built from,
and the mark sits in the first section, whose slot is 704x556 and crops it by
almost nothing.

#### Wired in nine places, all on the one switch

Route, sitemap, llms.txt, the About hub grid, the About menu, the header and
footer About lists, `pathsForDocument` in `lib/indexnow.ts`, and both
`INDEX_DOCS_QUERY` copies. Every one reads `pageActive`, so they cannot
disagree and nothing can link at a page that is not there.

```bash
node scripts/apply-bcorp-page.js                    # dry run, prints every word
node scripts/apply-bcorp-page.js --draft            # the Sanity draft only
node scripts/apply-bcorp-page.js --apply --active   # publish and switch on
```

The script checks the copy against the content rules, the audits' own title and
description limits, and `titleMatchesHeading` before it will write, so a break
shows up before a build rather than after one. It also checks the five areas
add to the overall within rounding.

**`audit-seo-complete.js` passes 9 of 9 with the page in**, on a local build.

#### Open, all of it Frank's

- **Every word of the copy.** What the certification covers and what B Lab
  assessed are claims about the business.
- **Whether the five category scores stay.** Publishing them invites the
  question about the two low ones, which is why the page answers it; it is
  still a choice.
- **"What we are still working on" names Governance and Customers.** Every
  well-regarded B Corp page admits something, and an admission cannot be
  greenwashing, but naming our own weak areas is his call.
- **Two of the three section photographs are placeholders**, both already live
  on /about/sustainability with alt text written from the images. The sections
  want photographs of this space.
- **Whether the B Corp section stays on /about/sustainability** now that it has
  a page of its own, or becomes a link to it.
- **Repointing the footer's Learn More** at this page, which is part of this
  ticket and waits on the page going live.

### CH-118 Upgrade to Next.js 16

**Scheduled after the pressing SEO work, Frank's call on 2026-09-17.** Not 15, which leaves Maintenance LTS on 2026-10-21. Scoped on 2026-09-15:

- React 18 to 19.2, with `@types/react` to match
- Sanity Studio 3 to 6, reading each major's migration notes on the way. v6 needs Node 22.12, so the Vercel project's Node setting moves off 20.x
- `next-sanity` 9 to 13, `@sanity/vision` 3 to 6, `sanity-plugin-mux-input` 2 to 5, and a `framer-motion` release that accepts React 19
- Async request APIs: 87 uses of `params`, `searchParams`, `cookies()`, `headers()` and `draftMode()` across 18 files. `npx @next/codemod@canary next-async-request-api .` does most of it
- `revalidateTag` needs a second argument, in `app/api/revalidate/route.ts`
- `images.qualities` defaults to `[75]`, and 12 image components ask for 90 or 100. List those qualities, or accept the change on purpose
- `middleware.ts` is deprecated in favour of `proxy.ts`, which cannot use the edge runtime
- Turbopack builds by default. `next.config.mjs` has no custom webpack config to migrate
- `next lint` is removed. ESLint was never set up here, so nothing is lost

Take a fresh Sanity export first, work on one branch, verify every page, the Studio, preview mode, booking links and the forms on a local build, and push once.

### Every class runs 50 minutes, and the share fields are filled. 2026-10-26

Two unrelated things Frank asked for in one pass, both dataset only. No
application code changed, so `audit-render-baseline.js` was not the tool for
either: the pages that moved moved because their content did.

#### 50 minutes, not an hour

CH-107 read the lengths off Jane and got Outdoor Yoga Therapy and Tai Chi at
60 minutes and Outdoor Pilates at 50. Frank has settled all three at 50.
`scripts/set-class-duration.js`, transaction `oYIqK8aBt7dLGaaLNsdk2B`, after
`sanity-backup-2026-10-26-before-social-meta-fields-documents.tar.gz`.

**A duration is not only a field, and two lines of copy went with it.** The Tai
Chi page said "an hour" twice, in its opening paragraph and in its call to
action heading, two screens above a schedule that would then have said 50. Both
are rewritten: "worth an hour of your week" to "worth fifty minutes of your
week", and "Begin With a Single Hour" to "Begin With a Single Class". Checked on
the rendered page, both are live and the word "hour" appears nowhere on it.

**The Curate Lifestyle Program's "8 weekly group education sessions (60
minutes)" is deliberately untouched.** A dataset-wide sweep for hour claims
found exactly three; that is the third, and it is a programme session rather
than a Recovery Sanctuary class, so nothing Frank said reaches it. The two hits
left in the source are a comment in `section-intro.tsx` and the 18:00-plus-60
worked example in `lib/structured-data.tsx`.

**JANE STILL SELLS YOGA AND TAI CHI AS 60 MINUTES.** Jane is not in this
repository, so that is a change somebody makes in the Jane settings, and until
it happens a visitor reads 50 here and books 60 there. Same class of problem as
the Jane address and the acupuncture provider list under CH-104.

Capacity went in alongside, 12 on all three, per his "the capacity is 12 for the
outdoor classes": every one of them runs in the Recovery Sanctuary.
`scripts/set-class-capacities.js`. The `Event` markup now publishes
`duration: PT50M`, `endTime` 50 minutes past the start, and
`maximumAttendeeCapacity: 12`.

#### The six documents an editor could not publish

**This was a Studio defect that no audit reading rendered HTML could ever have
caught, and it is worth understanding before trusting a passing check again.**

Six documents carried an empty share image: `/about`, `/blog`, `/classes`, both
blog posts and `/products`, plus an empty share description on `/products`.
Every one of them was sharing correctly, because `buildPageMetadata` substitutes
a photo the page already shows, which is the every-page rule working as
written. So `audit-metadata.js` passed, the cards looked right, and nothing
suggested a problem.

What it cost was the Studio. Every field on `sanity/schemas/socialMeta.ts` is
`Rule.required().error()`, and Sanity refuses Publish on an error, so Frank
could not publish any of those six documents at all. Not to change the share
image. Not to fix a word elsewhere on the page.

`scripts/fill-social-meta-fields.js`, transaction `QnTUkLMvmt3ECzV0Iw4FYq`.
`audit-seo-fields.js` now reports 59 of 59 documents complete on all eight
fields, from 53 of 59 on six.

**It writes what was already rendering, and that was verified rather than
assumed.** Each asset was read off the live `og:image` and each alt off the live
`og:image:alt`. All six fallbacks produce a plain centred 1200x630 band, checked
against the `rect` in each URL, so a bare asset reference with no crop and no
hotspot reproduces the same URL byte for byte. `imageEntry` is one function
serving both the stored field and the fallback, so there is no second code path
to disagree. Read twice off the production build before and after: every
`og:image`, `twitter:image`, alt, share title and share description identical.

**One real behaviour change, on /blog.** Its fallback was "the newest post's
photo", so its card moved whenever a post was published. The field now holds
the chard photograph that was there today. Arguably better, since a blog index
whose card changes under it is not something anybody chose, but it is a change
and the field is Frank's to redirect.

**`audit-seo-fields.js` now requires `socialMeta.title` and
`socialMeta.description` too.** They had been reported and not required, on the
reasoning that `SEO_QUERY` did not select them so nothing rendered them. Both
halves of that are out of date: it selects them and `buildPageMetadata`
publishes them. The Studio reason is the stronger one, and it applies to all
four share fields equally.

#### Reading a stale dev server as evidence, twice

**A dev server's data cache lives in the process, so clearing
`.next/cache/fetch-cache` on disk does not touch it.** The first "after"
reading of all six share cards came off `next dev`, matched the "before"
perfectly, and proved nothing: that server had started before the write and was
serving a cached GROQ response. The tell was `/classes` rendering its page
title where the fresh copy rendered its share title, which looked at first like
the patch having wiped a field it had not touched.

Two habits out of it. **Read before and after off the same server**, which the
first attempt did not. And **prove the server refreshed using something that is
meant to change**: the share cards were expected to be identical, so they could
not themselves show whether the cache had turned over. The Tai Chi copy could,
and did.

**`PAGE_REVALIDATE_SECONDS` is 3600 since #303, so the CH-104 note about
requesting a page twice is now an hour, not a minute.** A production build from
before that change still carries the 60 second window, which is why the older
`next start` on port 3000 was the fresh one and the dev server was not.

### The share images are optional again. 2026-10-28

**Two days after they were made required, and the two days are the lesson.**
`sanity/schemas/socialMeta.ts` had every field as `Rule.required().error()`,
Sanity refuses Publish on an error, and so six documents could not be published
at all: not to change the share image, not to fix a word three fields away.

The fix on 2026-10-26 was to fill all six with whatever each page was already
rendering. It unblocked the Studio, it changed nothing a visitor saw, and it
was still wrong, which Frank caught: "use the newest post and not have it fixed
on the chard photo. Just simply make it so that studio doesn't require the
field to be a requirement to publish."

**The pages that reach the fallback are exactly the ones whose card is
DERIVED.** That is not a coincidence, it is the every-page rule working:
default the image to a photograph the page already shows, so nobody has to
remember to pick one and it cannot drift from the page. Writing today's value
into the field freezes it and the card stops following the thing it was meant
to follow.

| page | its card follows |
| --- | --- |
| /blog | the newest post's photograph |
| a blog post | its own photograph |
| /about | its own hero, deliberately CLEARED on 2026-10-12 for this reason |
| /products | its own hero |
| /classes | the schedule's hero, or the Recovery Sanctuary's |

**All six were reverted, not only the one he named**, because the same
reasoning covers all six and this file already said so about /about.
`scripts/unfreeze-share-images.js`, transaction `kELH2ZLDdOeUbDvZ2brV5F`. It
refuses to unset an image that is not the one the fill script wrote, so a
picture an editor has since chosen is never thrown away. `/products`'s
`socialMeta.description` is kept: it is text with a static fallback, nothing
about it can drift, and the title and description are still required.

**The alt text is still an error, but only once an image is chosen.** A
required alt on an empty image would reinstate the block sideways, so it is a
`Rule.custom` that passes when there is no asset and fails when there is one
with no alt. An image somebody chose and left undescribed is still refused.

#### Sanity validates from the command line, and that is how this was proven

The Studio needs Frank's own login, so the rule could not be exercised by
clicking Publish. `npx sanity documents validate --dataset production` runs the
same schema against the real dataset and reports errors and warnings without
one. Measured on the same data:

| schema | result |
| --- | --- |
| before | **6 documents, 12 errors** |
| after | **0 errors**, 85 documents |

Errors are what block Publish; warnings do not, and both images now warn. Reach
for this command whenever a validation rule changes, rather than reasoning
about what the Studio will do.

**It also prints every schema drift in the dataset**, fields stored on
documents that no schema defines any more: `mux.track` internals, `fax` on
`siteSettings`, `promo` on `serviceLifestyle`, `seo` on `ourPrograms`. None is
a defect and none blocks anything, so do not sweep them on sight.

#### audit-seo-fields.js crashed Node and returned 127

Pre-existing, and worth knowing because it made the check useless from a shell:
it called `process.exit()` with a handle still open, Node aborted with
"Assertion failed: !(handle->flags & UV_HANDLE_CLOSING)", and a **passing** run
exited **127**, which every caller reads as failure. It sets `process.exitCode`
and lets Node drain now. A clean run exits 0.

**So an exit code measured through a pipe is not the script's.**
`node script.js | tail -16; echo $?` reports `tail`'s status, which is how this
went unnoticed: the run looked like it exited 0 for as long as anybody checked
it that way.

The four required fields are 59 of 59. Twelve image slots are empty and on
their fallback, which the audit now prints as a statement rather than a gap.
All 9 checks in `audit-seo-complete.js` pass, and the six share cards render
byte for byte what they rendered before any of this started.

### An empty Studio field never costs a page its share card. 2026-10-28

Frank, on making both share images optional earlier the same day: "can you
make sure that if those fields are not filled, that it will still be
represented through default settings of that page. I want to make sure that we
still optimize SEO and llm searches. This should be a rule throughout the whole
website. And every new page we make moving forward."

**Fifteen routes passed no fallback at all**, and every one of them had a card
only because an editor could not publish without filling the field. Making the
field a warning without this would have let anybody strip a page's card by
clearing a box: every treatment page, every service category, the five About
children, /contact, /cafe, /legal, /products/[slug], /our-programs and both
Curate Lifestyle pages.

**`image` is required on any indexed page**, so this cannot happen again:
TypeScript refuses a new page that skips it, exactly as it refuses one with no
`path`. It is typed `SeoImage | undefined` rather than `image?:`, which is the
whole trick: the property must be PRESENT, and the value may still be empty.
So a route cannot forget it, and a route whose hero is missing from the data is
not forced to lie about having one.

**The chain is three deep and the last step cannot fail.**

| | |
| --- | --- |
| 1 | the picture chosen in the Studio |
| 2 | a photograph the page already shows, which every route now passes |
| 3 | `SITE_SHARE_IMAGE`, the house card |

Step 3 is reached only when that photograph is itself missing from the data.
Before it existed, a page in that state published no card at all, which is
worse than a generic one: the link renders as a bare rectangle in every feed
and chat window it is pasted into.

**Nothing a visitor sees moved.** All fifty pages whose Studio image is set
render byte for byte what production renders, measured across twenty pages
covering every one of the fifteen routes: 18 of 20 identical, and the two
differences are the homepage, below, and a 404 on both sides from a wrong
slug in the comparison list.

#### Two checks, because a type and a page answer different questions

`audit-share-cards.js` fetches every page in the sitemap and fails one missing
any of eleven tags, or whose picture does not load. `test-share-fallback.ts`
calls `buildPageMetadata` directly.

**The unit test exists because the live site cannot exercise the fallback.**
Only six pages of fifty-six have an empty field, and the other fifty are
exactly the state that hid the fifteen routes. Clearing a field to test it
would mean writing to the shared production dataset for the sake of a check.
`buildPageMetadata` is pure, so it can simply be called with an empty `seo`.

**Node 24 runs a .ts file directly**, so the test needs no build step, but two
flags: `--env-file=.env.local`, because the import graph reaches
`sanity/env.ts` which throws on a missing project id, and `--import
./scripts/lib/alias-loader.mjs`, because Node reads neither the `@/` alias out
of tsconfig.json nor an extensionless relative import. That loader does
resolution only, so what the test imports is the file Next compiles.
`allowImportingTsExtensions` is on in tsconfig for the same reason, safe only
because `noEmit` is.

#### The homepage was building its card by hand

It never went through `buildPageMetadata`, so it missed two fixes the rest of
the site already had. `og:image:alt` read the alt off the **asset document**
rather than the one written against the picture, which is the CH-013 trap in
the one query nobody fixed, and the homepage published **no alt at all**. And
the file went out at its upload size rather than cropped to the card.

`LAYOUT_QUERY`'s `socialMeta` now has the same shape as `SEO_QUERY`, and the
layout calls `imageEntry` like everything else. Regenerating the types changed
20 lines and **133 exported type names before and after, none missing**.

**A LOGO IS LETTERBOXED, NOT CROPPED, AND THAT IS NOT A STYLE PREFERENCE.**
The homepage's share image is the Curate mark at 1280x1280. Cropping a square
mark to 1.91:1 slices the top and bottom off the circle, so the card showed a
broken ring, which is worse than the uncropped square it replaced. It was
caught by rendering the URL and looking at it, not by reading the code.
`markShareImageUrl` fills instead: the whole mark sized into 1200x630 on
white.

**It takes the asset URL rather than going through the image builder, and
that is the point.** `imageBuilder` works out a crop `rect` from the requested
aspect ratio before anything else, so asking it for `fit=fill` produced
`rect=0,304,1280,672&fit=fill`: sliced first, then padded, which is the
original defect with extra steps and looks correct in the source.

**Its alt now reads "Curate Health Logo"**, off the asset document, which
names the file rather than describing the mark. It is better than nothing and
it is editable in the Studio. Worth a sentence when somebody is next in there.

#### A picture too small for the card is reported, not failed

The audit reads the source dimensions out of the filename, which Sanity writes
there, because Sanity scales anything up to fill 1200x630: the Studio looks
fine and the card is a blurred icon.

**Two thresholds, because this covers two different problems:**

| | |
| --- | --- |
| under 200x200 | Facebook and LinkedIn refuse it, so the link shows no picture. **A failure.** |
| under 1200x630 | it renders soft, and usually as the small thumbnail rather than the wide card. **Reported**, because fixing it needs a bigger photograph that may not exist, and a gate nobody can turn green is a gate people stop reading. |

**How it is measured depends on how the picture is fitted**, which is not
obvious and got this wrong once. A cropped image has to COVER the card, so the
larger ratio decides; a fitted one only has to fit INSIDE it, so the smaller
does. A 600x600 cutout fitted is scaled 1.05 where the same file cropped is
scaled 2.0, and measuring the wrong one reported four product pages as badly
upscaled after they had been fixed.

Two pages are reported today and both need better source art: the compression
stockings and foot orthotics cutouts, at 1.3x and 1.6x.

#### EIGHT PAGES "SHARING A FAVICON" WERE A STALE CACHE, NOT A DEFECT

Worth the heading, because it cost a script, a backup and a round trip to
Frank, and because the same trap is already recorded twice in this file.

The audit reported three legal pages sharing the 180x180 `logo-black.png`,
below what the platforms accept, and /our-programs sharing a 352x344 logo.
`scripts/clear-undersized-share-images.js`, since deleted, was written to clear those four so
the fallback would take over, and the permission guard refused the write, so
it went to Frank. **He ran it and it refused: "nothing to clear, already
done?"**

It was right. Those four documents hold no share image and have not for some
time. **The dev server was replaying GROQ responses cached on disk from an
older state of the dataset.** The tell, which should have been read sooner:
`siteMetadata`'s own logo is 1280x1280, so a 180x180 appearing anywhere could
not have come from the layout, and `references()` reported **nothing in the
dataset pointing at that asset at all**.

**`.next/cache/fetch-cache` survives a dev server restart.** Stopping and
starting the server does not clear it; only deleting it does. The earlier note
says the data cache "lives in the process", which is true of the in-memory
half and wrong about this one. Delete the directory when a reading has to be
trusted:

```bash
rm -rf .next/cache/fetch-cache
```

**Check a surprising reading against production before building anything on
it.** Production has none of this project's caches, and it answered the
question in one request: those four pages were serving **no `og:image` at
all**, which is exactly what an empty field plus a route with no fallback
produces. That is the defect this branch fixes, and the undersized images were
never real.

On a cleared cache: **56 of 56 pages serve a complete share card**, 47 from a
Studio picture, 6 from a photograph the page shows, and the three legal pages
from the house card.

### Geo-targeting, 20 titles and the catchment. 2026-10-28

Frank: "I want to also make sure we cover the people that are looking for
these products and services in 'midtown' and when using the the word 'York'
as well."

**Ten service pages already named Toronto and twelve did not**, and among the
twelve were the three highest-volume searches Curate competes for:
physiotherapy, chiropractic care and massage therapy. Those carried
"Treatment & Services", a 2024 template that matches nothing anybody types
and spends characters Google counts. **Not one of the five product pages
named a city at all**, and "custom orthotics Toronto" is about as
local-intent as a search gets.

`scripts/propose-service-titles.js`, transaction `1OQZWvc2m4BxwK17p5s9mU`,
after `sanity-backup-2026-10-28-before-geo-targeting-documents.tar.gz`. Twenty
documents: twelve services and treatments, five products, the products index,
Our Team and Curate Lifestyle.

**The noun people search is not the one on the page.** They look for the
practitioner rather than the discipline: "chiropractor" over "chiropractic",
"naturopathic doctor" over "naturopathy". The title cannot carry both, because
`titleMatchesHeading` requires every significant word of the h1 and the h1 is
the discipline. So the noun goes in the meta description, which has room and
which Google reads. Chiropractic now opens "See a chiropractor at Curate
Health in Midtown Toronto"; massage therapy says "Registered massage therapy",
which is accurate since Andrew is an RMT and is also what people type.

**Seven descriptions rewritten, six left exactly as they were.** The ones
touched either failed to name Toronto or opened on filler: "Experience expert
physiotherapy", "Discover premium compression stockings", "Perfect for your
unique needs". Rewriting a good sentence to look busy is how Frank's September
decisions got overwritten by the dash sweep, so a description that already
named Midtown Toronto was left alone.

**`/cafe` was held back a round and is done now.** It was excluded on the
grounds that "Introducing Curate Cafe in Midtown Toronto" "reads as badly as
it sounds", which was simply wrong, and Frank said so: it is ordinary English
and it fits at 58 of 60.

**The real objection was different and worth separating**, because conflating
the two cost a round. "Introducing" earns nothing. Nobody searches it, it
spends twelve of the sixty characters Google shows, and it dates a page that
now carries a full menu and its own Google listing. A stranger reading that
result cannot tell whether this is a coffee shop or a restaurant.

So the heading moved with the title, since `titleMatchesHeading` would
otherwise drag "Introducing" back in:

| | |
| --- | --- |
| h1 | "An Organic Cafe in Midtown Toronto" |
| title | "Organic Cafe in Midtown Toronto", 47 of 60 |

"Organic cafe" is Frank's own language rather than a new claim: the share card
has read "An Organic Cafe Where Food Is Medicine" since 2026-09-10 and the
meta description already said "an organic, whole-food menu". **The share card
is untouched**, so that approved wording still goes out on a share.

**The brand is not lost by dropping "Curate Cafe" from the heading.** The page
is at /cafe, the navigation says Cafe, the share card still ends in "Curate
Cafe" through `shareBrand`, and the page title still ends in "| Curate
Health". `scripts/retitle-cafe-page.js`, transaction `3yDMSLjXUJh2wIb23wIyz6`.

#### "York" goes in `areaServed` and in one sentence, never in a title

**The bare word means at least four places in the GTA**: York Region thirty
kilometres north, York University at Keele and Finch, Fort York downtown, and
the old City of York, which is the one 989 Eglinton Ave W sits in. A title
saying "York" advertises to three audiences who cannot reach the door.

It would also break two things already decided. The content rules fix the
neighbourhood descriptor as "Midtown Toronto", and CH-021 spent a whole ticket
taking "York" out of the address because `addressLocality` was `"York, "` and
nothing on the site said Toronto. Titles are 60 characters; Toronto plus
Midtown plus York does not fit without wrecking them.

**`SERVICE_AREA` in `lib/structured-data.tsx` is the answer**, and it is what
schema.org provides for exactly this question. Eleven entries, Toronto as a
`City` and the rest as `Place`, since a neighbourhood is not a municipality
and the old City of York has not been one since 1998:

> Toronto, Midtown Toronto, York, Forest Hill, Cedarvale, Humewood, Oakwood
> Village, Wychwood, Hillcrest, St Clair West, Eglinton West

The neighbourhoods are Frank's own, confirmed 2026-10-28. **Do not widen this
to areas nobody comes from**: `areaServed` is a statement about the business,
and a list reaching across the GTA reads as spam to a search engine and as a
lie to a reader.

**Six places had `{ "@type": "City", name: "Toronto" }` written out by hand.**
They read one constant now. `areaServed: "CA"` on the ContactPoint is a
different statement, about where the phone line reaches, and is untouched.

#### The catchment is visible text as well as markup

**Markup alone would be invisible to half of what Frank asked to be found
in.** CH-101 recorded that ChatGPT and Perplexity pulled planted data out of
deliberately invalid JSON-LD, which means they read visible text and largely
ignore the markup. So the catchment is written out too, in two places and in
two registers:

It is on **`/contact` only**, after the opening paragraph:

> We are in Midtown Toronto on Eglinton West, close to Forest Hill,
> Cedarvale, Humewood and Oakwood Village, in the former City of York.

**A second copy shipped in the footer for part of a day and was removed the
same day.** Frank asked for it and then asked what it was actually worth,
which was the right question, and the honest answer is: very little. A footer
renders on every page, so Google treats it as boilerplate and discounts it,
while the /contact sentence is main content on the page that answers "where
are you". The answer engines might pick a footer up, since retrieval works on
chunks, but extraction pipelines commonly strip nav and footer precisely
because they repeat.

So it bought an uncertain little, and a neighbourhood list repeated across 56
pages is the shape of keyword stuffing even when every name is honest. **Do
not add one back to the footer** on the assumption it was forgotten; the
comment there says so too.

**"the former City of York", not "York".** It is accurate, and it is the one
phrasing that tells somebody in the old municipality that this is their
neighbourhood while telling somebody in York Region that it is not.

**Neither is a link, and there are no neighbourhood pages.** A page per area
that exists to catch one phrase is the doorway pattern CH-109 was closed over
and the "hundreds of pages" problem Frank ruled out on 2026-10-13.

`scripts/add-catchment-line.js` inserts the `/contact` sentence after the
opening paragraph rather than appending it, because appending would put it
after the driving directions where nobody orienting themselves would read it.
It refuses the run if that paragraph is not found byte for byte, and it is a
no-op once the sentence is there. Transaction `Ze86kZBiqZJr02hZQwd9ZE`.

#### `rm -rf .next` is the only thing that reliably clears a stale read

Three attempts at verifying these titles read the old ones, and two of them
looked like the fetch cache and were not:

- **Clearing `.next/cache/fetch-cache` while the dev server is running does
  nothing**, because the running server rewrites entries straight back. Stop
  the server first.
- **Clearing it with the server stopped was still not enough.** The titles
  were correct in the dataset, correct from Sanity's own CDN, and the client
  has `useCdn: false`, so nothing between the two could explain it. Next was
  still holding them somewhere else under `.next`.
- **`rm -rf .next`, with the server stopped, worked first time.** That is what
  the CH-104 note already says about builds, and it applies to `next dev` just
  as much.

**Check the dataset before chasing a cache.** Two of those three rounds would
have been one query: the stored value was right the whole time, which rules
out the write and points at the reader.

All 11 checks pass, `audit-unicode.js` reports 0 Cf characters, and
`audit-drafts.js` reports no draft that would delete published content.

---

## Full verification script

Run after each phase.

```bash
#!/usr/bin/env bash
BASE="https://www.curatehealth.ca"

echo "== Unicode contamination =="
# Audits Sanity, not rendered output. Rendered output under-reports, see CH-032.
node scripts/audit-unicode.js

echo "== 500s on unknown slugs =="
for u in /services/primary-care /services/chiropractic /services/physiotherapy /services/nonsense; do
  curl -sS -o /dev/null -w "  %{http_code} $u\n" "$BASE$u"; done

echo "== Canonicals =="
curl -sS -L "$BASE/" | grep -c 'rel="canonical"'

echo "== Sitemap host =="
curl -sS -L "$BASE/sitemap.xml" | grep -o '<loc>[^<]*' | grep -c 'www.curatehealth.ca'

echo "== Slugs =="
curl -sS -o /dev/null -w "  %{http_code} acupuncture (want 200)\n" -L "$BASE/services/rehab/acupuncture"

echo "== Flowpresso spelling =="
curl -sS -L "$BASE/services/recovery-sanctuary/flowpresso-therapy" | grep -o '<title>[^<]*'

echo "== llms.txt =="
node -e '
const CF = /\p{Cf}/gu;
fetch("https://www.curatehealth.ca/llms.txt").then(r => r.text()).then(t => {
  console.log("  Cf chars:    ", (t.match(CF) || []).length, "(under-reports, see CH-032)");
  console.log("  Flowspresso: ", t.includes("Flowspresso"));
  console.log("  Primary Care:", t.includes("Primary Care"));
  console.log("  bare domain: ", t.includes("https://curatehealth.ca"));
});'
```

---

## Definition of done

- Verification script passes clean
- Google Rich Results Test validates every schema type without error
- No page returns 5xx for any slug pattern
- Every sitemap URL returns 200 with no redirect
- One H1 per page, unique title and meta description per page
- Every image carries meaningful alt text
- Every blog post has a visible byline
- Frank has approved every piece of published copy
