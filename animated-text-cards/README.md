# Animated Text Cards — MegaScenes

Turn a short brief into a finished MP4: animated title cards, accent shapes, progress animation and transitions. The file is saved in your MegaScenes library and returned as `file_url`.

## What it does

- **create_motion_video** takes a title, aspect ratio (9:16, 16:9 or 1:1), style (kinetic, minimal or bold) and 1 to 8 cards with a headline, body and optional accent color. It renders a completed short clip from those cards, without calling an AI media-generation model.
- **get_account** shows your email, plan and credit balance.

The output is the completed motion-graphics clip, not a storyboard or a prompt for a later generation. The Studio is available separately if you want to add generated footage to the result.

## Install

```
/plugin install animated-text-cards --marketplace megascenes-app/claude-plugins
```

## Connect

The plugin connects to `https://megascenes.com/api/claude/motion-studio/mcp`. Sign in to MegaScenes, or create an account, the first time Claude uses it.

## Data

The brief and the rendered file are stored in your MegaScenes account. No third-party media model is called by this endpoint.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
