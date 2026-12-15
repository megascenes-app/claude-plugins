# HD Video Upscaler

HD Video Upscaler upscales a video that is already in your MegaScenes library 2x or 4x, or to the smallest factor that reaches 1080p, 1440p or 2160p. It uses faithful upscalers, Topaz Proteus, Topaz Precision (Iris for faces, Artemis for clean footage, Dione for interlaced video) and SeedVR2, which sharpen the footage you have without redrawing it. Length, sound and frame rate stay the same. The upscaled video is saved back to your library with a download link.

It also lists the files in your library and shows your account email, plan and balance.

Requires a MegaScenes account; Claude asks you to sign in the first time. Claude tells you the price before every run, and nothing runs until you say yes. A run that fails is refunded.

## What it does
- `list_my_videos` lists the videos in their library, newest first, each with its `asset_id`, length and a link. When the library is empty it returns the page where they can upload one.
- `estimate_video_upscale_cost` gives the price of one upscale, from the video's length, size and frame rate, with the output size. It changes nothing.
- `create_video_upscale` starts the upscale of one video (`asset_id`) with the same settings as the estimate and `expected_credits` set to its price. Settings: `engine` (`topaz`, `topaz_precision`, `seedvr2`), `precision_setting` (`Iris`, `Artemis High Quality`, `Dione TV`, with `topaz_precision`), and `upscale_factor` (2 or 4) or `output_resolution` (`1080p`, `1440p`, `2160p`). Nothing runs at a different price.
- `get_video_upscale` returns the state of an upscale; when it is done, the `file_url` of the upscaled video in their library. A failed run is refunded.
- `get_account` shows the email, plan and balance of the signed-in account.

## What you can ask

- "Upscale my old 480p clip to 1080p."
- "Make this interview sharper, it has faces."

## Limitations
Upscaling sharpens what is in the footage; it does not add detail that was never filmed, and very blurry or compressed sources stay soft. Output up to 4K (2160p). One video per run, already in your MegaScenes library; attachments from the chat are not passed to the plugin.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install video-upscaler@megascenes
```

## Connecting
- HD Video Upscaler talks to the MegaScenes server at `https://megascenes.com/api/claude/video-upscaler/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in or create an account (OAuth with PKCE). Then you come straight back to the chat.

## Data and privacy
The video you pick goes to MegaScenes and to the upscaling provider; the upscaled video is saved in your MegaScenes library. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
