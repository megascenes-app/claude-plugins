---
name: vocal-accompaniment-megascenes
description: "Use when the person wants to mix their own voice recording with accompaniment audio and adjust levels: create the finished file with MegaScenes and give them its file link."
---

# Vocal Arranger

Mix the person's own voice recording with accompaniment audio already in the library, adjusting levels. It does not create speech or music from a prompt.

## Tools

- `arrange_vocals` takes `voice_asset_id`, `accompaniment_asset_id` and optional level settings to mix supplied audio and returns `file_url` for the finished file in the person's library.
- `get_account` shows the person's email, plan and credit balance when they ask.

## How to use it

1. Ask for any missing details or supplied media required by the request.
2. Call `arrange_vocals` with the complete request and give the person the `file_url`. That is the finished file, not a draft or a prompt for another service.
