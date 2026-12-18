# Image Generator — MegaScenes

Assemble a modular pattern tile from explicit geometric shapes, repetitions, layout and palette. The input is a small geometric specification, not a free-text illustration prompt. The file is saved in your MegaScenes library and returned as `file_url`.

## What it does

- **compose_image** takes `shape` (triangle, square, diamond, hexagon or circle), `repeat` (2-8 per side), `layout` (grid, checkerboard or diagonal) and `colors` (2-4 hex colors). It returns a modular pattern tile, not a generic image from a prompt.
- **get_account** shows your email, plan and credit balance.

The initial renderer assembles explicit geometric shapes into a pattern tile; it does not call a third-party media model or write an illustration from a text prompt.

## Install

```
/plugin install shape-illustration-megascenes --marketplace megascenes-app/claude-plugins
```

## Connect

The plugin connects to `https://megascenes.com/api/claude/shape-illustration-ms/mcp`. Sign in to MegaScenes, or create an account, the first time Claude uses it.

## Data

The supplied brief/files and rendered output are stored in your MegaScenes account. The initial renderer assembles explicit geometric shapes into a pattern tile; it does not call a third-party media model or write an illustration from a text prompt.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
