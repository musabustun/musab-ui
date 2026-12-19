@AGENTS.md

## Claude-specific notes

- Reply to the owner in Turkish; keep code, commits and repo docs in English.
- Use subagents by task size: `model: "haiku"` for research/reading, `model: "sonnet"` for code.
  Give each one explicit file ownership; integrate and verify their work yourself.
- Overlay/animation checks in the Claude Browser pane: a hidden pane does not tick animations or
  `requestAnimationFrame`, so timing-based checks lie. Show the pane, use real clicks/keys, and call
  `document.getAnimations().forEach(a => a.finish())` before measuring positions (see `docs/GOTCHAS.md`).
- The owner's local ECC "GateGuard" hook may ask you to state facts before the first Bash/Write or before
  deleting files — state them and retry; don't disable the hook.
