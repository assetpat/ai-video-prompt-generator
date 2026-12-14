# AI Video Prompt Generator

Turn a scene idea into a copy-ready prompt for AI video tools such as Google Flow. The CLI formats your brief into a timed shot plan with visual continuity, camera cues, and audio directions. It runs locally without an API key or dependencies.

## Quick start

Requires Node.js 20 or later. Clone or download the repository, open a terminal in its folder, and run:

```sh
node generate.mjs --idea "A barista catches a falling cup in a crowded cafe" --dialogue "รับทันพอดี!"
```

Copy the printed prompt into your video generator. The CLI creates prompt text.

| Option | Meaning | Default |
| --- | --- | --- |
| `--idea` | Scene and main action | Required |
| `--style` | Visual style and lighting | Cinematic, realistic lighting |
| `--duration` | Whole seconds, 3 to 60 | 8 |
| `--ratio` | `9:16`, `16:9`, or `1:1` | `9:16` |
| `--dialogue` | Exact spoken line, including Thai text | Ambient sound and effects |
| `--help` | Show command usage | |

## License

[MIT](LICENSE)
