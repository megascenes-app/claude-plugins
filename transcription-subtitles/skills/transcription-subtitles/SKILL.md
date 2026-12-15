---
name: transcription-subtitles
description: "Use when the person wants this for their own files in MegaScenes: turns the speech in an audio or video file from your MegaScenes library into text and SRT subtitles with timestamps, and can also save a copy of the video with the subtitles drawn in, back to your library. Also for listing their files and checking their account."
---

# Transcription & Subtitles by MegaScenes

This plugin works only with files that are already in the person's MegaScenes library. Its tools are `list_my_media`, `estimate_transcription_cost`, `create_transcription`, `get_transcription`, `get_account`.

## Tools

- `list_my_media` lists the video and audio files in their library, newest first, each with its `asset_id`, length and a link. When the library is empty it returns the page where they can upload one.
- `estimate_transcription_cost` gives the price of transcribing one file, from its length. It changes nothing.
- `create_transcription` starts the transcription of one file (`asset_id`), with `expected_credits` set to the price from the estimate. Optional: `language` (ISO 639-1 code, detected when left out) and `burn_subtitles` (videos only: also saves the video with the subtitles drawn in). Nothing runs at a different price.
- `get_transcription` returns the state of a transcription; when it is done, the `text`, the `srt` subtitles and, with `burn_subtitles`, the `file_url` of the subtitled video in their library. A failed run is refunded.
- `get_account` shows the email, plan and balance of the signed-in account.

## Steps

1. Call `list_my_media` and agree on the file with the person.
2. Call `estimate_transcription_cost` and tell them the price from the result. When the result says the balance is not enough, give them the terms and the link from that result.
3. When they say yes, call `create_transcription` with that price in `expected_credits`, and `burn_subtitles` if they want the subtitles in the video.
4. Call `get_transcription` every 10 to 20 seconds until it is done, then give them the text, the SRT when they want subtitles, and the `file_url` of the subtitled video.

Only start a run the person asked for, at the price you told them. If a result says the file does not fit (too long, no sound, not theirs), tell them what it says.

## Examples

- "Transcribe the interview I uploaded to MegaScenes." → `list_my_media`, `estimate_transcription_cost`, then `create_transcription` and `get_transcription`.
- "Make Italian subtitles for my latest video and put them on the video." → `create_transcription` with `language: "it"` and `burn_subtitles: true`.
- "Give me an SRT file for this clip." → the `srt` from `get_transcription`.
