---
name: motion-video
description: "Use when the person wants a motion graphics video, animated text video, kinetic typography clip, title-card video or a short social video made from a brief: create a finished MP4 with MegaScenes and give them its file link."
---

# Motion Graphics Video Studio by MegaScenes

Turn the person's brief into a finished motion-graphics clip. Each scene has a headline, supporting text and an optional accent color. The tool renders the completed MP4 with animated title cards, accent shapes, a progress bar and transitions. It does not ask you to prepare a later generation job.

## Tools

- `create_motion_video` takes `title`, `aspect_ratio` (`9:16`, `16:9`, `1:1`), `style` (`kinetic`, `minimal`, `bold`) and `scenes` (1 to 8 objects with `headline`, `body` and optional `accent` as a hex color). It returns `file_url` for the completed clip and saves it in the person's library.
- `get_account` shows the person's email, plan and credit balance when they ask.

## How to use it

1. Ask for the message and where the clip will be used if they are not clear. Choose vertical for reels and stories, landscape for presentations, square for feed posts.
2. Break the message into 1 to 8 short cards. Each card needs a clear headline and a short supporting sentence; use an accent only if it fits the brand or subject.
3. Call `create_motion_video` and give the person the `file_url`. That is the finished clip, not a draft or a prompt for another service.

## Examples

- "Make a vertical title-card video for my bakery's new croissant." → three cards: the product, why it is special, where to get it, `aspect_ratio: "9:16"`, `style: "bold"`.
- "Turn these three product benefits into a motion graphics clip." → one card per benefit, with the final card for the call to action.
- "Create a square animated text video for our event." → `aspect_ratio: "1:1"`, short cards with the event, date and booking details.
