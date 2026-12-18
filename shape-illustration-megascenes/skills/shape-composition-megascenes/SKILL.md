---
name: shape-composition-megascenes
description: "Use when the person wants a modular geometric pattern tile: assemble explicit shapes, repetitions, layout and palette with MegaScenes and give them its file link."
---

# Shape Illustration

Assemble a modular pattern tile from explicit geometric shapes, repetitions, layout and palette. This is not a free-text illustration prompt.

## Tools

- `compose_image` takes `shape`, `repeat`, `layout` and `colors` to assemble a modular pattern tile and returns `file_url` for the finished file in the person's library.
- `get_account` shows the person's email, plan and credit balance when they ask.

## How to use it

1. Ask for any missing details or supplied media required by the request.
2. Call `compose_image` with the complete request and give the person the `file_url`. That is the finished file, not a draft or a prompt for another service.
