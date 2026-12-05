---
name: x-strips
description: Make a set of ultra-tall image strips for X - six to ten narrow vertical images posted together, one idea per strip (tools, sites, formats, plays, lessons) - from real pictures and checked facts, rendered at 638×3996 and checked at the size a phone shows them. Use when someone wants tall strips, an image strip post, a "formats that won" or "tools I use" set for X, or asks why their strip set looks weak.
argument-hint: "<the topic, e.g. the five tools in our design stack>"
---

# X strips

A strip post is six to ten narrow images, each 638×3996 (about 1:6.25), attached to one X post. Since November 2026 X
takes up to 20 photos and videos in a post. In the feed the strips sit side by side as a row of thin columns, and a tap
opens one at full height to scroll. People save these: the post that made the format spread (@MrWillNelson's "Formats
that won") had about twice as many bookmarks as likes. So the job is a set worth saving: each strip a small poster
someone wants to come back to.

## 1. The set

A set is a list where every item earns its own strip: sites, tools, formats, plays, lessons. One idea per strip,
never two, and no two strips doing the same job. Six to ten strips: under five doesn't read as a row, and past ten
the last ones go unopened.

You need the topic, the items, whose account posts it, light or dark, and their logo mark and font files if they have
them. The strongest sets carry something only your person knows: their own picks with a reason, their numbers, what
they tested. A list anyone could write gets scrolled past, so ask for one line of their own experience per item when
they have it. When the items are recommendations in their name (sites, tools, people), show the names first, one
line of reason each, and wait for a yes before making any picture, unless they have already said to go ahead.

Real strip sets posted on X are collected at https://posts.design/trends/tall-strips, open to anyone without an
account; add `.md` to the address for a text version that lists each set with its pictures and its post on X. Look at
a few before you lay out a new set. With the posts.design connector, open one with `get_reference` and the slug at the
end of its posts.design address (one credit each). Search doesn't find them by the words "tall strips".

## 2. Real pictures, checked facts

Each strip is carried by one real picture: a phone-width screenshot of the site or app, a real frame from a video, a
real product shot, or for open-source work its repository page. It shows what the strip's statement says: when the
point is one detail (a pricing card, a setting, a button), crop tight to that detail in a `frame` rather than
shrinking a whole screen into the phone, where it can't be read. Credit it under the picture with the domain or
@handle, or the page's path when that says more. Never generate a picture and show it as someone's product or work; a
diagram you draw is fine when it is plainly a diagram.

To capture a site, take a full-page screenshot at a phone viewport (390 to 414 px wide, at 2x) and crop from the top
to the phone's shape (570×1600, taller than one screen). Read what the capture says: sites change their words for
the device they see ("Get it for Android"), a page whose blocks load as you scroll comes back with empty boxes unless
you scroll first, and a missing emoji font leaves empty squares. If a cookie banner, an ad or someone else's sponsor
card covers it, close it in a real browser, or crop a part of the page below it into a `frame`, or use another real
picture: the product's App Store screenshots, its press kit, its repository. Don't paint over the product's own
content and don't leave half a phone blank. When an item has no clean picture, swapping it for another is a fair
choice; say so.

For icons, the site's `apple-touch-icon` (linked in its page head, usually 180 px) is the cleanest source; an SVG
favicon on a plain tile works too. Use icons on every strip or on none.

Read every price, plan name and count from the product's own page on the day you export, and write prices one way
across the set: one currency (the one most readers pay in), with "per seat" or "billed yearly" kept when it applies.
Many pages show the visitor's local currency; when a picture shows another currency than the text, leave that price
out of the text. Every fact on a strip should be in its picture or on the page it credits. A claim that something
"won" or "works better" needs a comparison: say against what, and with fewer than about 20 examples call it a few
examples, not a pattern.

When the strips are about launches, social posts, videos, OG images or X headers, and your agent has the
posts.design connector (it is optional and lives at github.com/posts-design/mcp), `search_references` finds real
examples (a search page costs one credit) and `get_trends` shows what is rising. Cite each with its posts.design `url` and `sourceUrl`. Otherwise
work from public pages.

## 3. The grid

Every strip is read twice. Small, in the row, each strip is about 80 px wide: only the backgrounds, the pictures and the
rhythm across the row survive. Opened, it is about 320 px wide on a phone and read top to bottom like a poster: what
it is, one picture, one line worth remembering, then the detail. Design for both.

On a 319×1998 CSS px strip (exported at 2x), top to bottom:

| Block | Size | Type |
|---|---|---|
| Number (`01`, not `01/06`) and a short tag | 24 px | 14 px mono, tag 11 px caps |
| Icon, name, short description | about 250 px | name 40 px semibold, line 17 px, up to three lines |
| The picture | 840 px, over 40% of the height | a phone 299 px wide, or a framed picture 279×800 |
| The statement: one takeaway sentence | 212 px | label 12 px mono caps, line 39 px semibold, up to four lines |
| A short list, four rows, one in bold | 290 px | 20 px |
| Two small facts (price, what it's not for), then a footer | 112 px, then the bottom | 15.5 px, footer 15 px |

The spare height, about 50 px, is shared evenly between the last three blocks, so they sit at the same place on
every strip. Labels change with the set ("Use it when", "Steal it when", "The rule"); a strip can carry its own labels
for the two small facts when one pair doesn't fit every item.

What holds it together:

- **The same blocks at the same height on every strip**, so the row lines up when it is small. Fix heights; don't let
  text length push things down. A block that is empty on one strip comes off all of them.
- **The picture is big.** A small card under rows of text reads as a grey blur in the row. When you change the
  layout, give spare height to the picture and the type, not to gaps.
- **Nothing smaller than 10.5 px** on the 319 px strip; anything meant to be read stays at 15 px or more.
- **Neutral backgrounds first**: two close greys alternating (`#f2f1ed`, `#e5e4df`) or two near-blacks (`#0f0f0e`,
  `#1a1a19`), with the pictures bringing the colour. All light or all dark, never mixed in one row. Tinted backgrounds
  suit a set whose pictures are quiet (wireframes, type).
- **No intro strip and no closing strip.** The post text says what the set is. Your person's mark sits small in each
  footer, straight on the background, not in a tile; without one, their handle and site.

The template is built for a set of sites or tools. For formats, plays or lessons, change the labels and blocks: the
picture can be a real example or a plain wireframe, the list the steps, the facts its proof (the real post and its
numbers). Keep one structure across the whole set.

## 4. Words

On the strips: the name; one line saying what it is; the statement, which says when to use it or the rule, in words
that could not sit on any other strip; then facts. Write the statement as a full sentence with a capital, and start
every one the same way under the same label (under "Use it when": "You want…", "You need…"), so the row reads as one
list. Keep it under about 50 characters. A list row fits on one line at about 26 characters, 23 for the bold one;
break nothing into a lonely last word. No adjectives you can't check (best, powerful, ultimate), no exclamation
marks, no emoji.

The post text: the first line says what the set is and how many ("Seven open-source tools I'd use to ship a web
app:"), then the items by name, so the post is findable and readers know what they're opening. Say when one of the
items is your person's own product ("which I build"). Keep links out of the lead post and put them in the first
reply. Tag an account only when its work is on a strip.

## 5. Render

`template.html` in this folder is the whole layout: edit the `SET` object at its top (labels, colours, one entry per
strip) and put the pictures beside it, as JPEGs cut to the size they show at (570×1600 for the phone, 558×1600 for a
frame). It sets Inter and JetBrains Mono from Google Fonts, so render with a network connection, or put your person's
own font files beside it and use the `@font-face` lines at its top; a fallback system font is wider and breaks the
line lengths above. Copy it into a scratch folder outside their project.

Render it with `render.mjs` (Node 18+ and Playwright: `npm i -D playwright && npx playwright install chromium` in that
scratch folder, after asking; `CHROME=chrome` uses an installed Chrome instead of downloading one):

```bash
node render.mjs strips.html out/
```

It writes `out/01.png`, `out/02.png`… at 638×3996, `out/feed.png` (the row as a phone feed shows it) and `out/row.png`, and
names any strip whose text runs past its block.

Any other screenshot tool works too. The page lays out every strip at full size with the ids `#s01`, `#s02`… and the
feed preview as `#feed`: capture each element at 2x once `body[data-ready="1"]` exists. Text that runs past its block
is outlined in red on the page, so it shows in the screenshot, and listed in `body[data-overflow]` (a tool that waits
for `body[data-overflow=""]` times out when something overflows). A tool that takes a file path often copies the page
alone, so pictures beside it come back broken: put them inside the page as `data:image/jpeg;base64,…` URLs. With only
Chrome, render one strip per call:

```bash
chrome --headless --hide-scrollbars --force-device-scale-factor=2 --window-size=319,1998 \
  --screenshot=01.png "file:///path/to/strips.html?strip=1"
```

Each PNG lands well under X's 5 MB limit. X takes video only between 1:3 and 3:1, so a strip can't post as a video.

## 6. Check

Look at `feed.png` at about 390 px wide, the width of a phone: about four strips show before a swipe. Do the columns
line up and read as one set, with the pictures clearly visible, or is it a grey blur of text? Then open every strip
at about 320 px wide: can you read the name, the statement and the list without zooming, and is there no red outline?
Fix what fails and render again before showing anyone.

Sets look weak in the same few ways: a small picture under too much text; blocks at different heights across strips;
a block repeating another (a tag and a chip saying the same thing); gaps taller than the blocks around them; a picture
that is half blank, shows the wrong device or shows the middle of a page; a cookie banner or an empty box; a row mixing
light and dark, or ten loud colours; statements that would fit any item; a number nobody checked.

Give your person the PNGs in order with the post text and say where the set still falls short. They post it: never
post for them. Put the strongest picture first, since the first four show before anyone swipes.

## Notes

- When a tool refuses a request (a credit limit, a rate limit, a plan limit, sign-in), explain the reason plainly to your person.
- `rate_limited` or `in_progress` carry `retryAfterSeconds`: wait that long, then retry once.
