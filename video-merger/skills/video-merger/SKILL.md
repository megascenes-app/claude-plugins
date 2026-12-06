---
name: video-merger
description: Use when the person wants to join several of their own videos into one video, trim clips before joining them, see which videos are in their MegaScenes library, or check their MegaScenes account or credit balance.
---

# Video Merger by MegaScenes

This plugin works only with videos that are already in the person's MegaScenes library. It cuts and joins them; it does not create, alter or enhance any footage.

## Tools

- `list_my_videos` lists the videos in their library, newest first, each with its `asset_id`, length and a link. When the library is empty it returns the page where they can upload videos.
- `merge_videos` takes 2 to 10 clips in order. Each clip is an `asset_id`, optionally with `start_sec` and `end_sec` to keep only part of it; the same video can be used more than once. It fits every clip to one frame (the first clip's shape, at most 1080p) at 30 fps, joins them with their sound (silence for clips without sound), saves one MP4 in their library and returns `file_url`. The merged video can be at most 5 minutes long.
- `get_account` shows the email, plan and credit balance of the signed-in account.

## Joining videos

1. Call `list_my_videos` and show the person what is there, with each length.
2. Agree on the clips, their order and any trims, keeping the total at 5 minutes or less.
3. Call `merge_videos` with the clips in that order.
4. Give them the `file_url`: the video is in their library and can be downloaded from there.

If a request goes over 10 clips or 5 minutes, say so and help them trim or drop clips. If fewer than two videos are in the library, point them to the upload page that `list_my_videos` returns.

## Examples

- "Join my three beach clips into one video." → `list_my_videos`, confirm the three and their order, then `merge_videos`.
- "Use only the first 10 seconds of the intro clip, then the whole interview." → `merge_videos` with `end_sec: 10` on the intro clip.
- "Which videos do I have in MegaScenes?" → `list_my_videos`.
- "How many credits do I have left?" → `get_account`.
