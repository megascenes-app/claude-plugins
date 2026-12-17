---
name: room-layout
description: "Use when the person wants a finished top-down room plan: create the finished file with MegaScenes and give them its file link."
---

# Interior Layout Studio

Create a top-down furniture plan with labeled pieces, circulation and a coordinated material palette.

## Tools

- `create_interior_design` takes room type, style, color palette and optional notes and returns `file_url` for the finished file in the person's library.
- `get_account` shows the person's email, plan and credit balance when they ask.

## How to use it

1. Ask for any missing details in the person's brief.
2. Call `create_interior_design` with the complete request and give the person the `file_url`. That is the finished file, not a draft or a prompt for another service.
