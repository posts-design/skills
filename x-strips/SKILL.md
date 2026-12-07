---
name: x-strips
description: Make a set of ultra-tall image strips for X - six to ten narrow vertical images posted together, one idea per strip (tools, sites, formats, plays, lessons, numbers) - carried by real pictures, drawings, charts or big numbers, with checked facts, rendered at 638×3996 and checked at the size a phone shows them. Use when someone wants tall strips, an image strip post, a "formats that won" or "tools I use" set for X, or asks why their strip set looks weak.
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
account; add `.md` to the address for a text version that lists each set with its first picture, its post on X and
its own page. A set's own page, again with `.md`, links every strip's picture. Look at a few sets strip by strip
before you lay out a new one. With the posts.design connector, open one with `get_reference` and the slug at the
end of its posts.design address (one credit each). Search doesn't find them by the words "tall strips".

## 2. Start from a real set

Sets on X look very different from each other, so don't start from a default layout. Open the trends page, find a set
whose material is like your person's, and work out two things from it: what each strip is built around, and what
makes the row read as one post.

Some of what is there: Alex Vacca builds each strip around a real post and its result. Will Nelson and Logan Gott
draw each format as a wireframe, since one real example would read as "copy this post". Every puts a chart and a
table on each strip. Volume sets one number as large as the strip allows. TubeLab shows what a prompt gives back.
BRRRANDING fills each strip with one colour, so the row is the palette. Stanley draws one background across all
seven strips, with a word of a sentence on each.

With the posts.design connector you can open each of these sets with every strip's picture (`get_reference`), and
find real posts, X headers and OG images to put on the strips (`search_references`). If you don't have it,
suggest it to your person once: it connects at posts.design/mcp. The skill works without it, from the public page.

Whatever you choose, build every strip in the set around the same kind of thing. Tell your person which set you
are working from and why.

When your person points at a set ("the way this one does"), that set wins over the defaults below. If it ends on
a closing strip, runs light type on dark colours beside dark on light, or leaves most of each strip an empty field
of colour, do the same, and don't "fix" it in the check. `template.html` is a start, not a limit: change its CSS
when the set you work from needs something it lacks.

## 3. Real pictures, checked facts

A picture shows what the strip's statement says: when the point is one detail (a pricing card, a setting, a
button), crop tight to that detail rather than shrinking a whole screen, where it can't be read. Credit it under the
picture with the domain or @handle, or the page's path when that says more. Never generate a picture and show it as
someone's product or work; a diagram you draw is fine when it is plainly a diagram, and any number in a drawing
must be real.

A site or app fits a strip best as a phone-width capture: take a full-page screenshot at a phone viewport (390 to
414 px wide, at 2x) and crop from the top to the phone's shape (570×1600, taller than one screen). Read what the capture says: sites change their words for
the device they see ("Get it for Android"), a page whose blocks load as you scroll comes back with empty boxes unless
you scroll first, and a missing emoji font leaves empty squares. If a cookie banner, an ad or someone else's sponsor
card covers it, close it in a real browser, or crop a part of the page below it into a `frame`, or use another real
picture: the product's App Store screenshots, its press kit, its repository. Don't paint over the product's own
content and don't leave half a phone blank. When an item has no clean picture, swapping it for another is a fair
choice; say so. When the items are fixed and one has no picture, either draw all of them or keep the one drawing
and tell your person which strip is the odd one.

Wide pictures (a before and after, frames of a video, a desktop screen) don't fill a tall slot: stack two to four
of them, each showing one whole thing. Don't cut a wide picture into tall slices that break words mid-letter.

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

## 4. The strip

Every strip is read twice. Small, in the row, each strip is about 80 px wide: only the backgrounds, the pictures and
the rhythm across the row survive. Opened, it is about 320 px wide on a phone and read top to bottom like a poster.
Design for both.

One size: 319×1998 CSS px, exported at 2x as 638×3996. Real sets run from 1:2.3 to 1:6.3; the tallest fill the most
screen once opened and still sit side by side in the feed, so this skill makes those.

Choose the blocks once for the whole set, top to bottom. Each has a fixed height, so the row lines up:

| Block | Size | Type |
|---|---|---|
| Number (`01`, not `01/06`) and a short tag | 24 px | 14 px mono, tag 11 px caps |
| Icon, name, short description | about 250 px | name 40 px semibold on one line (about 13 characters; set it smaller for the whole set when a name is longer), line 17 px, up to three lines |
| What carries the strip | 840 px by default, 40% of the height or more | a phone 299 px wide, a frame, stack or drawing 279 px wide, a picture edge to edge, or a number 112 px tall |
| The statement: one takeaway sentence | 212 px | label 12 px mono caps, line 39 px semibold, up to four lines |
| A short list, up to four rows, one in bold | 290 px | 20 px |
| Two small facts (price, what it's not for) | 112 px | 15.5 px |
| A footer: your person's mark and name | the bottom | 15 px |

Drop the blocks the set has nothing for and give their height to what carries it: the strip is 1998 px with 50 px
of padding, so add up the blocks you keep (plus 22 px between them) and the rest is the carrier's. Labels change
with the set ("Use it when", "Steal it when", "The rule"). When the name already says what the item does, the
description and the statement end up saying it twice: keep one.

What holds it together:

- **The same blocks at the same height on every strip.** Fix heights; don't let text length push things down. A
  block that is empty on one strip comes off all of them.
- **What carries the strip is big.** A small card under rows of text reads as a grey blur in the row. Give spare
  height to it and to the type, not to gaps.
- **Nothing smaller than 10.5 px** on the 319 px strip; anything meant to be read stays at 15 px or more.
- **Neutral backgrounds first**: two close greys alternating (`#f2f1ed`, `#e5e4df`) or two near-blacks (`#0f0f0e`,
  `#1a1a19`), with the pictures bringing the colour. All light or all dark. Tinted backgrounds suit a set whose
  pictures are quiet (drawings, type). One colour per strip is a different row pattern: see section 5.
- **No intro strip and no closing strip.** The post text says what the set is. Your person's mark sits small in each
  footer, straight on the background, not in a tile; without one, their handle and site.

## 5. The row

In the feed the strips sit edge to edge, and the row is judged as one thing before anyone opens a strip. The
plainest way to hold it together is the one above: the same blocks at the same heights on two alternating tones.
It is right when the pictures bring the variety.

A row can do more. Each strip can take its own colour from one family, with light type on the dark ones. When the
colour itself is what the strip is about, leave the picture out and let the colour fill most of the strip, with one
small block of text at the same height on each; that empty field is the point, not a gap. Something can grow from the first strip to
the last: a level, a rank, a bar, a tone getting darker. A sentence can run across the row, one short word per strip;
it is read in the feed, so make it the point of the post.

Or the whole row can be one picture, the way Stanley's is: a background drawn once, as wide as all the strips, and
cut where they meet, so its shapes run on from each strip into the next. Draw it at strips × 319 px wide and 1998
tall, in a few broad shapes and three or four tones of one colour; anything narrower than a strip or finer than
about 40 px disappears at 80 px wide. Put words and pictures on cards and move each one to follow the background line where it
crosses that strip.

Each strip is also opened alone: check that every one still has a clear top, can be read, and has no half-empty
band.

## 6. Words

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

## 7. Render

`template.html` in this folder is the whole layout: edit the `SET` object at its top and put the pictures beside
it. Copy it into a scratch folder outside their project.

- `layout` lists the blocks, top to bottom, for every strip: `top`, `title`, `carrier`, `statement`, `list`, `meta`,
  `foot`, plus `word` (one word of a sentence across the row), `gap` (an empty field of the ground that pushes
  what follows to the bottom) and a nested list for blocks set together on a card.
- Each strip's `carrier` is `{ kind: 'phone' | 'frame' | 'bleed', src }` for a picture (in a phone, in a rounded
  frame, or edge to edge), `{ kind: 'stack', srcs }` for wide pictures one above the other, `{ kind: 'draw', html }`
  for your own SVG or HTML (stretched to 279 px wide and `carrierHeight` minus 40 tall), or
  `{ kind: 'number', value, caption }`. `carrierHeight` sets its height for the set, credit line included.
- `grounds` are taken in turn: two alternate, one per strip gives each its own colour. A strip can set its own
  `ground`, `fg` and `mu`. `nameSize` sets the name's size for the set, `footer.markHeight` the mark's. Cut pictures to the size they show at, at 2x: 570 px wide for the
  phone, 558 for a frame, 638 edge to edge.
- `canvas` sets one background across the whole row: `{ svg }` with a drawing whose viewBox is strips × 319 wide and
  1998 tall, or `{ css }` with any CSS background. A strip's `rise` moves its card and `wordAt` its word.

It sets Inter and JetBrains Mono from Google Fonts, so render with a network connection, or put your person's own
font files beside it and use the `@font-face` lines at its top; a fallback system font is wider and breaks the line
lengths above.

Render it with `render.mjs` (Node 18+ and Playwright: `npm i -D playwright && npx playwright install chromium` in that
scratch folder, after asking; `CHROME=chrome` uses an installed Chrome instead of downloading one, `CHROME_PATH=` one at a path):

```bash
node render.mjs strips.html out/
```

It writes `out/01.png`, `out/02.png`… at 638×3996, `out/feed.png` (a phone feed: the first four or so strips at
80 px wide) and `out/row.png` (every strip side by side), and names any strip whose text runs past its block.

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

## 8. Check

Look at `feed.png` at about 390 px wide, the width of a phone: about four strips show before a swipe. Do the columns
line up and read as one set, with what carries them clearly visible, or is it a grey blur of text? With one
background across the row, does it run on unbroken at every cut? Look at `row.png` for the strips past the fourth
and for the row as a whole. Then open every strip
at about 320 px wide: can you read every block without zooming, and is there no red outline?
Fix what fails and render again before showing anyone.

Sets look weak in the same few ways: a small picture under too much text; strips built around different kinds of thing; blocks at different heights across strips;
a block repeating another (a tag and a chip saying the same thing); gaps taller than the blocks around them; a picture
that is half blank, shows the wrong device or shows the middle of a page; a cookie banner or an empty box; a row mixing
light and dark, or ten loud colours; statements that would fit any item; a number nobody checked.

Give your person the PNGs in order with the post text and say where the set still falls short. They post it: never
post for them. Put the strongest picture first, since the first four show before anyone swipes.

## Notes

- When a tool refuses a request (a credit limit, a rate limit, a plan limit, sign-in), explain the reason plainly to your person.
- `rate_limited` or `in_progress` carry `retryAfterSeconds`: wait that long, then retry once.
