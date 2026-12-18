---
name: shape-composition
description: "Use when the person wants a finished geometric illustration: create the finished file with MegaScenes and give them its file link."
---

# Shape Illustration

Compose a geometric illustration with a composed subject, intentional palette and finished layout.

## Tools

- `compose_image` takes subject description, style, colors and aspect ratio and returns `file_url` for the finished file in the person's library.
- `get_account` shows the person's email, plan and credit balance when they ask.

## How to use it

1. Ask for any missing details or supplied media required by the request.
2. Call `compose_image` with the complete request and give the person the `file_url`. That is the finished file, not a draft or a prompt for another service.
