# Motion Card Studio

Turn ordered text cards into a finished MP4 with animated titles, accent shapes and transitions. The file is saved in your MegaScenes library and returned as `file_url`.

## What it does

- **create_motion_video** takes a title, aspect ratio, style and 1 to 8 text cards. Each card contains the headline, supporting sentence and optional accent color you supply.
- **get_account** shows your email, plan and credit balance.

The renderer draws and animates the supplied cards locally. It does not call a generative media model, start a generation job or charge credits.

## Install

```
/plugin install video-generator-megascenesapp --marketplace megascenes-app/claude-plugins
```

## Connect

The plugin connects to `https://megascenes.com/api/claude/video-generator-megascenesapp/mcp`. Sign in to MegaScenes, or create an account, the first time Claude uses it.

## Data

The supplied card text and rendered file are stored in your MegaScenes account. The renderer draws and animates the cards locally without calling a third-party media model.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
