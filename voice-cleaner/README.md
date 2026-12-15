# Voice Cleaner

Voice Cleaner removes background noise (traffic, wind, hum, room noise) from the speech in an audio or video file that is already in your MegaScenes library. The voice is kept, quiet words included, and the level is evened out. In a video the picture is copied exactly as it is and only the sound track is replaced. The cleaned copy is saved back to your library with a download link; your original stays as it is.

It also lists the files in your library and shows your account email, plan and balance.

Requires a MegaScenes account; Claude asks you to sign in the first time. Claude tells you the price before every run, and nothing runs until you say yes. A run that fails is refunded.

## What it does
- `list_my_media` lists the video and audio files in their library, newest first, each with its `asset_id`, length and a link. When the library is empty it returns the page where they can upload one.
- `estimate_voice_clean_cost` gives the price of cleaning one file, from its length. It changes nothing.
- `create_voice_clean` starts the cleaning of one file (`asset_id`), with `expected_credits` set to the price from the estimate. Nothing runs at a different price.
- `get_voice_clean` returns the state of a cleaning; when it is done, the `file_url` of the cleaned copy in their library. A failed run is refunded.
- `get_account` shows the email, plan and balance of the signed-in account.

## What you can ask

- "Remove the wind noise from my latest video."
- "Clean up the voice in the podcast recording I uploaded."

## Limitations
For speech: music and singing are not what it is made for. Up to 30 minutes per file, within your library's upload limits. The cleaned sound is mono. A file without a sound track cannot be cleaned. One file per run, already in your MegaScenes library; attachments from the chat are not passed to the plugin.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install voice-cleaner@megascenes
```

## Connecting
- Voice Cleaner talks to the MegaScenes server at `https://megascenes.com/api/claude/voice-cleaner/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in or create an account (OAuth with PKCE). Then you come straight back to the chat.

## Data and privacy
The sound of the file you pick goes to MegaScenes and to the audio provider that cleans it; the cleaned copy is saved in your MegaScenes library. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
