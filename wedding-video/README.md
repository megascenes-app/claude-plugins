# Wedding Video Maker

A short wedding video for an announcement, a save the date or a keepsake: a romantic scene from your description, or a photo of the two of you from your MegaScenes library brought to life.

## What it does
Describe the scene and what the video is for: the couple walking through a vineyard at sunset, rings on a table with candles, petals falling over a garden arch, for an announcement, a save the date, a keepsake or a thank you. Or pick a photo of the two of you from your MegaScenes library and bring it to life. You get a short clip, wide, tall for reels and stories, or square. For engagement news, save the dates, wedding websites and anniversaries. Claude tells you the price first and delivers it in your MegaScenes account when you say yes.

**Where the file comes from:** every piece here is prepared inside your MegaScenes account as a paid service job. Nothing is made until you say yes, and the price in credits comes first.

Limitations: a short clip of a few seconds, silent unless you ask for sound and the model offers it. A photo is optional; if you use one, only the couple from your own photos, with the consent of both, never a famous person. The photo must already be in your MegaScenes library; attachments from the chat are not passed to the plugin. Making a file needs a signed-in MegaScenes account and runs in it; nothing is made until you confirm. Not for sexual or adult content. Files are saved in your MegaScenes library.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install wedding-video@megascenes
```

## Connecting
- Wedding Video Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/wedding-video/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each clip uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- Clips take one to a few minutes: Claude checks on progress, and the clip plays in a viewer in the chat where Claude supports interactive apps (a link in Claude Code).

## Tools
| Tool | What it does |
|---|---|
| `list_wedding_video_models` | Models for wedding videos with settings and starting prices. Read-only. |
| `estimate_wedding_video_cost` | Exact price of one wedding video before it runs. Read-only. |
| `create_wedding_video` | Starts one wedding video in your account. Uses credits; needs sign-in. |
| `get_wedding_video` | Status and file links. Read-only. |
| `list_my_images` | Your uploads and images made here, to pick the one to start from. Read-only. |
| `get_account` | Your plan and credit balance. Read-only. |

## Example prompts
- "A wedding announcement video of a couple walking through a vineyard at sunset"
- "A save the date video with rings on a table, candles and falling petals"
- "Bring the photo of us in my MegaScenes library to life"

## Data and privacy
What you give for the clip (the picture you pick from your library, if any, and the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
