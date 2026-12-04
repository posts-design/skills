# posts.design skills

Free skills for making social posts and launch assets. Each one is a folder with a `SKILL.md` that Claude Code, Codex and other
agents that read skills can follow. They work on their own, with no account.

## x-strips

Makes a set of tall image strips for X: six to ten narrow images posted together, one idea per strip (tools, sites,
formats, lessons), from real pictures and checked facts. It includes the page template and a render script, and checks
each set at the size a phone shows it.

![Six light strips, one per design reference site: posts.design, Mobbin, Rebrand Gallery, Details, 60fps and Bencho, each with a phone capture of the site](examples/x-strips-reference-sites.jpg)

A set we posted on X in December 2026, made the way this skill describes.

## Install

Copy a skill’s folder into your agent’s skills folder:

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
