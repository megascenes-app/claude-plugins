---
name: motion-title-cards
description: "Use when the person wants animated text cards as a finished MP4: render their supplied titles and supporting sentences with MegaScenes and give them the file link."
---

# Motion Card Studio

Turn the person's ordered text cards into a finished motion-graphics MP4. Use only facts supplied by the person; do not invent claims, prices, opening hours, availability or promises.

## Tools

- `create_motion_video` takes `title`, `aspect_ratio` (`9:16`, `16:9` or `1:1`), `style` (`kinetic`, `minimal` or `bold`) and `scenes`, an ordered list of 1 to 8 text cards. Each card has `headline`, `body` and optional `accent`. It returns `file_url` for the completed clip in the person's library.
- `get_account` shows the person's email, plan and credit balance when they ask.

## How to use it

1. Ask for any missing card text or output format.
2. Call `create_motion_video` with the complete ordered card list and give the person the returned `file_url`. That is the finished file, rendered locally from the supplied cards, not a prompt or job for a media-generation service.
