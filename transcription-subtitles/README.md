# Transcription & Subtitles

Transcription & Subtitles turns the speech in an audio or video file that is already in your MegaScenes library into text and SRT subtitles with timestamps. The language is detected, or you can name it. For a video it can also save a copy with the subtitles drawn into the picture, back to your library with a download link. Your file is transcribed as it is: the words are what was said.

It also lists the files in your library and shows your account email, plan and balance.

Requires a MegaScenes account; Claude asks you to sign in the first time. Claude tells you the price before every run, and nothing runs until you say yes. A run that fails is refunded.

## What it does
- `list_my_media` lists the video and audio files in their library, newest first, each with its `asset_id`, length and a link. When the library is empty it returns the page where they can upload one.
- `estimate_transcription_cost` gives the price of transcribing one file, from its length. It changes nothing.
- `create_transcription` starts the transcription of one file (`asset_id`), with `expected_credits` set to the price from the estimate. Optional: `language` (ISO 639-1 code, detected when left out) and `burn_subtitles` (videos only: also saves the video with the subtitles drawn in). Nothing runs at a different price.
- `get_transcription` returns the state of a transcription; when it is done, the `text`, the `srt` subtitles and, with `burn_subtitles`, the `file_url` of the subtitled video in their library. A failed run is refunded.
- `get_account` shows the email, plan and balance of the signed-in account.

## What you can ask

- "Transcribe the interview I uploaded to MegaScenes."
- "Make Italian subtitles for my latest video and put them on the video."
- "Give me an SRT file for this clip."

## Limitations
Up to 30 minutes per file, within your library's upload limits. One file per run, already in your MegaScenes library; attachments from the chat are not passed to the plugin. Timing comes from the speech segments, and words that are hard to hear can be transcribed wrong.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install transcription-subtitles@megascenes
```

## Connecting
- Transcription & Subtitles talks to the MegaScenes server at `https://megascenes.com/api/claude/transcription-subtitles/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in or create an account (OAuth with PKCE). Then you come straight back to the chat.

## Data and privacy
The sound of the file you pick goes to MegaScenes and to the speech-to-text provider that transcribes it; the text and subtitles stay in your MegaScenes account with the run. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
