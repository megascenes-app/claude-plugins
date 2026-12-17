---
name: instrumental-composition
description: "Use when the person wants a finished instrumental composition: create the finished file with MegaScenes and give them its file link."
---

# Music Studio

Compose an instrumental with chord harmony, bass, melody and percussion from your musical brief.

## Tools

- `create_music_track` takes genre, mood, duration and optional tempo and returns `file_url` for the finished file in the person's library.
- `get_account` shows the person's email, plan and credit balance when they ask.

## How to use it

1. Ask for any missing details in the person's brief.
2. Call `create_music_track` with the complete request and give the person the `file_url`. That is the finished file, not a draft or a prompt for another service.
