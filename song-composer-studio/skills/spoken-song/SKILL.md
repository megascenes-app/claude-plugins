---
name: spoken-song
description: "Use when the person wants a finished spoken-vocal song: create the finished file with MegaScenes and give them its file link."
---

# Song Composer

Set the supplied lyrics to an instrumental composition. The initial version uses a local speech synthesizer for the vocal, not singing.

## Tools

- `create_song` takes lyrics, genre, mood and optional tempo and returns `file_url` for the finished file in the person's library.
- `get_account` shows the person's email, plan and credit balance when they ask.

## How to use it

1. Ask for any missing details in the person's brief.
2. Call `create_song` with the complete request and give the person the `file_url`. That is the finished file, not a draft or a prompt for another service.
