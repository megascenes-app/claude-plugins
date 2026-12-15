---
name: video-upscaler
description: "Use when the person wants this for their own files in MegaScenes: upscales a video from your MegaScenes library 2x or 4x, or to 1080p, 1440p or 2160p, with Topaz or SeedVR2 upscalers that sharpen the existing footage without redrawing it, keeping its length, sound and frame rate. The result is saved back to your library. Also for listing their files and checking their account."
---

# HD Video Upscaler by MegaScenes

This plugin works only with files that are already in the person's MegaScenes library. Its tools are `list_my_videos`, `estimate_video_upscale_cost`, `create_video_upscale`, `get_video_upscale`, `get_account`.

## Tools

- `list_my_videos` lists the videos in their library, newest first, each with its `asset_id`, length and a link. When the library is empty it returns the page where they can upload one.
- `estimate_video_upscale_cost` gives the price of one upscale, from the video's length, size and frame rate, with the output size. It changes nothing.
- `create_video_upscale` starts the upscale of one video (`asset_id`) with the same settings as the estimate and `expected_credits` set to its price. Settings: `engine` (`topaz`, `topaz_precision`, `seedvr2`), `precision_setting` (`Iris`, `Artemis High Quality`, `Dione TV`, with `topaz_precision`), and `upscale_factor` (2 or 4) or `output_resolution` (`1080p`, `1440p`, `2160p`). Nothing runs at a different price.
- `get_video_upscale` returns the state of an upscale; when it is done, the `file_url` of the upscaled video in their library. A failed run is refunded.
- `get_account` shows the email, plan and balance of the signed-in account.

## Steps

1. Call `list_my_videos` and agree on the video and the size with the person.
2. Call `estimate_video_upscale_cost` and tell them the price and output size from the result. When the result says the balance is not enough, give them the terms and the link from that result.
3. When they say yes, call `create_video_upscale` with the same settings and that price in `expected_credits`.
4. Call `get_video_upscale` every 20 to 30 seconds until it is done (it takes a few minutes), then give them the `file_url`.

Only start a run the person asked for, at the price you told them. If a result says the file does not fit (too long, no sound, not theirs), tell them what it says.

## Examples

- "Upscale my old 480p clip to 1080p." → `estimate_video_upscale_cost` with `output_resolution: "1080p"`, then `create_video_upscale` and `get_video_upscale`.
- "Make this interview sharper, it has faces." → `engine: "topaz_precision"`, `precision_setting: "Iris"`.
