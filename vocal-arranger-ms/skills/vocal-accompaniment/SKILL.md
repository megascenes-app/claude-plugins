---
name: vocal-accompaniment
description: "Use when the person wants a spoken-vocal mix over supplied accompaniment: create the finished file with MegaScenes and give them its file link."
---

# Vocal Arranger

Mix supplied lyrics, spoken by a local speech synthesizer, over accompaniment audio already in the library. The initial version does not compose new music.

## Tools

- `arrange_vocals` takes lyrics and an accompaniment audio asset_id from the library and returns `file_url` for the finished file in the person's library.
- `get_account` shows the person's email, plan and credit balance when they ask.

## How to use it

1. Ask for any missing details or supplied media required by the request.
2. Call `arrange_vocals` with the complete request and give the person the `file_url`. That is the finished file, not a draft or a prompt for another service.
