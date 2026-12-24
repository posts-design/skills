# Claude skills for social media post design and product launch videos, by posts.design

Free skills for social media post design and launch assets, built to avoid AI slop. They start from something real: a
post you like, your website or your own video.

Not a designer? Start with [copy-post-style](#copy-post-style). Give your agent a reference post and it builds yours in
that style, with your words, colours and logo, as a PNG and an editable HTML page. You can find one on
[posts.design](https://posts.design), a gallery of 5,000+ real social posts from 1,000+ brands, free to browse.

Working on a product launch video? [make-video-mockup](#make-video-mockup) films your website on a laptop,
[rebuild-video](#rebuild-video) turns a video you made into editable code, and [layered-sound](#layered-sound) scores a
video with your own music. To plan or make a new launch video, use `launch-video-direction` and `remake-video` in
[posts-design/mcp](https://github.com/posts-design/mcp). Both need a posts.design account.

Each skill is a folder with a `SKILL.md` that Claude Code, Codex and other agents that read skills can follow. They work
on their own, with no account.

## x-strips

Makes a set of tall image strips for X: six to ten narrow images posted together, one idea per strip (tools, sites,
formats, lessons, numbers), built around real pictures, drawings, charts or big numbers, with checked facts. It
includes the page template and a render script, and checks each set at the size a phone shows it.

![Six light strips, one per design reference site: posts.design, Mobbin, Rebrand Gallery, Details, 60fps and Bencho, each with a phone capture of the site](examples/x-strips-reference-sites.jpg)

A set we posted on X in December 2026, made the way this skill describes. Real strip sets from X are collected at
[posts.design/trends/tall-strips](https://posts.design/trends/tall-strips).

## copy-post-style

Takes the look of one post, OG image or X header you like and builds yours in it. Your agent measures the reference:
where things sit, how large the type is, which colours it uses and how much of the picture each takes. It writes that
down as a short style card in numbers, then builds your image with your words, colours and logo at the exact size you
need, and checks it beside the reference.

![Resend’s dark green “Resend Forge” post above a posts.design post with the same layout: a giant condensed headline, a dark slab rising over it showing the homepage, a lavender glow and two small corner labels](examples/copy-post-style-resend-forge.png)

[Resend’s Forge post](https://posts.design/at-resend-forward-we-re-introducing-two-new-2026-10-21) (top) and a post
for posts.design made after it (bottom).

Needs Node.js 18 or later and Playwright with Chromium; your agent tells you what it will install and asks first. The
measure-first idea follows [extract-taste](https://github.com/ibelick/skills/tree/main/skills/extract-taste) by
Julien Thibeaut, which does the same for whole websites.

## make-mockup-studio

Photographs your website on a laptop. Your agent captures the live page at the size a 14-inch screen shows it, puts it
on a laptop in a real room and shoots it the way a camera would: the headline sharp, the edges and the room soft, a
little grain. It makes two shots, straight on and a low close-up, for OG images, social posts or a 3000-pixel hero.

![Two photos of a laptop screen showing the posts.design homepage in front of a blurred room: one from the front, one from below and the side with the headline in focus](examples/make-mockup-studio-posts-design.jpg)

The posts.design homepage, straight on (left) and as a low close-up (right).

Needs Node.js 18 or later and Playwright with Chromium. It downloads 27 MB once: the three.js 3D library and a room
photo from Poly Haven. Your agent tells you what it will install and asks first. The method follows
[photographing-software](https://github.com/ibelick/skills/tree/main/skills/photographing-software) and
[device-frames](https://github.com/ibelick/skills/tree/main/skills/device-frames) by Julien Thibeaut.

## make-video-mockup

Films your website on a laptop. Your agent captures the page from top to bottom, writes a shot list (the headline read
up close, a turn across the page as it scrolls, a slide along a row of cards, a pull back to the whole screen) and
renders it frame by frame into a silent MP4 with hard cuts, 12 to 30 seconds long.

![A short video of the posts.design homepage on a laptop screen: a close-up of the headline, the page scrolling at an angle, close-ups of video posts playing in the grid, and a pull back to the whole page](examples/make-video-mockup-posts-design.webp)

The posts.design homepage in six shots.

It uses make-mockup-studio’s laptop and room, so install both, and it needs FFmpeg. A 20-second video takes about
20 minutes to render. The shot rules follow
[filming-software](https://github.com/ibelick/skills/tree/main/skills/filming-software) by Julien Thibeaut.

## get-device-frames

Puts a page or a screenshot inside a clean, flat device: a phone, a tablet, a laptop or a browser window. The devices
are drawn as vector shapes with no maker’s logo, and the PNG has a transparent background, so it drops onto any post,
slide or landing page.

![The posts.design homepage framed three ways on a light background: in a phone, on a laptop and in a dark browser window](examples/get-device-frames-posts-design.jpg)

The posts.design homepage in a phone, a laptop and a browser window.

Needs Node.js 18 or later and Playwright with Chromium; your agent tells you what it will install and asks first. The
device measurements follow [device-frames](https://github.com/ibelick/skills/tree/main/skills/device-frames) by
Julien Thibeaut.

## rebuild-video

Turns a video you made into code you can edit. Your agent rebuilds it frame by frame: the type, shapes, interface,
logos and motion in HTML with [HyperFrames](https://github.com/heygen-com/hyperframes), the sound as it was. It
measures the key frames first, so type sizes, colours and gradients match, and checks every font loaded before it
renders. Then change a word, a colour, the size or the language, and render it again. It works best on videos made
of graphics. Rebuild only videos you made or have the right to use.

![Our Sunray video above its rebuild: the same lavender card with “Study the best launches.” and the same move into “posts.design, in your agent.”](examples/rebuild-sunray.gif)

Our own launch video (top) and its rebuild in code (bottom): 0.98 similar, frame by frame.

Needs Node.js 22 or later and FFmpeg. HyperFrames downloads a headless Chrome on its first render. The measuring
script uses Playwright with Chromium, or the Chrome you have; without it your agent reads the frames by eye and marks
those values. Your agent tells you what it will install and asks first.

## sound-breakdown

Makes a sound breakdown of a video you give it: the video plays over an editor’s timeline of itself, with a strip of
its shots and one audio track per instrument or voice, each named for what you see and hear.

![A sound breakdown: the video in a window above a timeline with V1, Dialogue, Song vocal, Drums, Bass and Synths & FX tracks](examples/sound-breakdown-gta-vi.webp)

Eight seconds of a breakdown of Rockstar Games’ GTA VI pre-loading post, made with the kit this skill runs.

## layered-sound

Scores a video with a music track you made or hold the rights to. The track is split into its instruments, which
enter and leave with the story: the melody alone in the first bar, hi-hats from the second, kick and bass on the
video’s turn, a breath before the logo, and everything back on it. A voice-over stays on top: the music dips under it
while anyone speaks.

sound-breakdown and layered-sound run a kit on your machine with Node.js, FFmpeg and Python. Your agent downloads it
from the `breakdown/` folder of [github.com/posts-design/mcp](https://github.com/posts-design/mcp), tells you what
it will install and asks first.

## Install

With Node.js, one line installs them for the agents you pick:

```bash
npx skills add posts-design/skills
```

Or copy a skill’s folder into your agent’s skills folder yourself:

- Claude Code: `~/.claude/skills/` for every project, or `.claude/skills/` inside one project
- Codex: `~/.codex/skills/`, or `.agents/skills/` inside one project
- Another agent: the folder it reads skills from

```bash
git clone https://github.com/posts-design/skills.git
cp -r skills/x-strips ~/.claude/skills/
```

Then ask for what you want, for example “make tall strips of the seven tools in our design stack”.

## Licence

MIT. See [LICENSE](LICENSE).

The posts.design connector and the skills that use it are at
[github.com/posts-design/mcp](https://github.com/posts-design/mcp).
