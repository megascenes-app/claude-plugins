---
name: vector-brand-mark
description: "Use when the person wants a finished vector brand mark: create the finished file with MegaScenes and give them its file link."
---

# Logo Studio

Create a clean vector brand mark from your name, preferred style and palette.

## Tools

- `create_logo` takes brand name, style, colors and optional symbol and returns `file_url` for the finished file in the person's library.
- `get_account` shows the person's email, plan and credit balance when they ask.

## How to use it

1. Ask for any missing details in the person's brief.
2. Call `create_logo` with the complete request and give the person the `file_url`. That is the finished file, not a draft or a prompt for another service.
