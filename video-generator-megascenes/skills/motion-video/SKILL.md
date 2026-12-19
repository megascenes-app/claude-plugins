---
name: motion-video-megascenes
description: "Use when the person wants a motion graphics video, animated text video, kinetic typography clip, title-card video or a short social video made from a brief: create a finished MP4 with MegaScenes and give them its file link."
---

# Animated Title Studio

Turn the person's brief into a finished motion-graphics clip, without adding facts that were not supplied. Each scene has a headline, supporting text and an optional accent color. The tool renders the completed MP4 with animated title cards, accent shapes, a progress bar and transitions. It does not ask you to prepare a later job for another service.

## Tools

- `create_motion_video` takes a title, aspect ratio (`9:16`, `16:9`, `1:1`), style (`kinetic`, `minimal`, `bold`) and 1 to 8 shots. Each shot has a `headline` and `body`: for a motion-graphics video these are the text and supporting sentence shown on its card, with an optional `accent` color. For one visual shot, you can instead pass `prompt` with the full description, `aspect_ratio` and `style`. It returns `file_url` for the completed clip and saves it in the person's library. An optional `request_id` lets a retry or a later retrieval use the same request; To get a price, call `create_motion_video` with the complete request and its `request_id` but WITHOUT `expected_credits`. The result shows the price. Show it to the person and ask for confirmation. Then call `create_motion_video` again with the same complete request, the same `request_id` and `expected_credits` equal to that exact price. Never use another tool for the estimate.
- `get_account` shows the person's email, plan and credit balance when they ask.

## How to use it

1. Ask for the message and where the clip will be used if they are not clear. Choose vertical for reels and stories, landscape for presentations, square for feed posts.
2. Break the message into 1 to 8 short cards. Each card needs a clear headline and a short supporting sentence; use an accent only if it fits the brand or subject. **Use only facts present in the person's brief.** Do not invent daily routines, opening hours, freshness, ingredients, quality claims, prices, discounts, availability, locations, promises, testimonials or calls to action that were not provided. You may shorten or reorder their words, but never add a new commercial fact. If a useful fact is missing, ask for it instead of guessing.
3. Call `create_motion_video` with a unique `request_id`. If the result is a quote, show its exact price and ask for confirmation; then repeat the same complete request with `expected_credits` and the same `request_id`. If the result is a running render, call it again with only the same `request_id`. Give the person the final `file_url`; never create a second request_id for the same video.

## Examples

- "Make a vertical title-card video for my bakery's new croissant." → three cards using only the supplied facts: the new croissant, its stated ingredients or characteristics, and the stated invitation to visit. Do not add “fresh every morning”, “handmade daily”, opening hours or a quality claim that was not in the brief. `aspect_ratio: "9:16"`, `style: "bold"`.
- "Turn these three product benefits into a motion graphics clip." → one card per benefit, with the final card for the call to action.
- "Create a square animated text video for our event." → `aspect_ratio: "1:1"`, short cards with the event, date and booking details.
