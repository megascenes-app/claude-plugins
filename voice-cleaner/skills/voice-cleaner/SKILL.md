---
name: voice-cleaner
description: "Use when the person wants this for their own files in MegaScenes: removes background noise from the speech in an audio or video file from your MegaScenes library and saves the cleaned copy back to your library. In a video the picture stays exactly the same and only the sound track is replaced. Also for listing their files and checking their account."
---

# Voice Cleaner by MegaScenes

This plugin works only with files that are already in the person's MegaScenes library. Its tools are `list_my_media`, `estimate_voice_clean_cost`, `create_voice_clean`, `get_voice_clean`, `get_account`.

## Tools

- `list_my_media` lists the video and audio files in their library, newest first, each with its `asset_id`, length and a link. When the library is empty it returns the page where they can upload one.
- `estimate_voice_clean_cost` gives the price of cleaning one file, from its length. It changes nothing.
- `create_voice_clean` starts the cleaning of one file (`asset_id`), with `expected_credits` set to the price from the estimate. Nothing runs at a different price.
- `get_voice_clean` returns the state of a cleaning; when it is done, the `file_url` of the cleaned copy in their library. A failed run is refunded.
- `get_account` shows the email, plan and balance of the signed-in account.

## Steps

1. Call `list_my_media` and agree on the file with the person.
2. Call `estimate_voice_clean_cost` and tell them the price from the result. When the result says the balance is not enough, give them the terms and the link from that result.
3. When they say yes, call `create_voice_clean` with that price in `expected_credits`.
4. Call `get_voice_clean` every 10 to 20 seconds until it is done, then give them the `file_url`.

Only start a run the person asked for, at the price you told them. If a result says the file does not fit (too long, no sound, not theirs), tell them what it says.

## Examples

- "Remove the wind noise from my latest video." → `list_my_media`, `estimate_voice_clean_cost`, then `create_voice_clean` and `get_voice_clean`.
- "Clean up the voice in the podcast recording I uploaded." → the same, on the audio file.
