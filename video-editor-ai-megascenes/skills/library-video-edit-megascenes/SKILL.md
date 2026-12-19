---
name: library-video-edit-megascenes
description: "Use when the person wants an edited MP4 from your own video: create the finished file with MegaScenes and give them its file link."
---

# Library Clip Editor

Trim and transform a video already in the library into a finished MP4.

## Tools

- `edit_video` takes a library video asset_id, editing actions and output settings and returns `file_url` for the finished file in the person's library.
- `get_account` shows the person's email, plan and credit balance when they ask.

## How to use it

1. Ask for any missing details or supplied media required by the request.
2. Call `edit_video` with the complete request and give the person the `file_url`. That is the finished file, not a draft or a prompt for another service.
