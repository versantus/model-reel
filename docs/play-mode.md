# Play mode (phone-fit player)

> Spec for issue #12. Authoring JSON is unchanged — see `docs/llms-full.md`.

Play mode is a **playback-only** layout: the conversation column and a pinned playback bar. It is not a reskin of the desktop editor, and it is not a Claudia / Assembly course player.

## Why

The default player is a simulated macOS desktop (wallpaper, window chrome, traffic lights, product sidebar). On a phone (~390px) that chrome fills the screen. The chat is a sliver, and the playback bar sits under a window that does not fit.

## When play mode is on

| Condition | Play mode? | Desktop shell? |
|-----------|------------|----------------|
| Viewport width ≤ 640px (phone / narrow) | Yes | No |
| `?embed=1` or `?embed=true` | Yes (forced) | No |
| Path `/play` | Yes (forced) | No |
| Desktop width, no embed, not `/play` | No | Yes (unchanged) |
| Editor visible and not forced | No | Yes (desktop editor stays) |

`?demo=` deep links work in every case. Examples:

- `/?demo=lazy-vs-detailed-prompt` — desktop simulation on a wide screen; play mode on a phone
- `/?demo=lazy-vs-detailed-prompt&embed=1` — play mode at any width (iframe later)
- `/play?demo=lazy-vs-detailed-prompt` — same as embed

## Layout rules

Play mode **must**:

- Fill the viewport with the chat column (messages + streaming)
- Keep the playback bar on screen (play / pause, stop, restart, speed, progress)
- Hide the product sidebar by default (optional drawer behind a menu control)
- Use `overflow-x: hidden` so a ~390px viewport has no horizontal page scroll

Play mode **must not**:

- Render the macOS desktop wallpaper (`.macos-desktop`)
- Render window chrome, traffic lights, or a fake browser toolbar
- Open simulated Chrome / Word / PDF desktop windows
- Skin the UI as Claudia or Assembly

Desktop **must not** change: same JSON demo on a wide screen still uses `DesktopShell` (wallpaper, window, sidebars, floating playback pill).

## Playback bar (play variant)

- Full-width bar docked to the bottom of the viewport
- Controls: play/pause, stop, restart, progress, event counter, speed
- No Edit button (authoring stays on the desktop editor)
- Must fit a 390px-wide row without forcing page-level horizontal scroll

## Product views

| `productType` | Play-mode column |
|---------------|------------------|
| `chatgpt` | ChatGPT messages + input; sidebar in a drawer |
| `claude-chat` | Claude chat messages + input; sidebars hidden / drawer |
| `claude-cowork` | Task thread only; sidebars hidden / drawer |
| `claude-code` / `claude-code-gui` | Existing session column, no window chrome |

## Out of scope

- Claudia / Assembly branding or course chrome
- Shipping a production Model Reel release
- Changing simulation JSON or the desktop editor
