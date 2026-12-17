# Music Studio

Compose an instrumental with chord harmony, bass, melody and percussion from your musical brief. The file is saved in your MegaScenes library and returned as `file_url`.

## What it does

- **create_music_track** takes genre, mood, duration and optional tempo and returns a finished instrumental composition.
- **get_account** shows your email, plan and credit balance.

The initial renderer synthesizes and mixes the composition locally; it does not call a third-party media model.

## Install

```
/plugin install music-studio-composer --marketplace megascenes-app/claude-plugins
```

## Connect

The plugin connects to `https://megascenes.com/api/claude/music-studio/mcp`. Sign in to MegaScenes, or create an account, the first time Claude uses it.

## Data

The brief and rendered file are stored in your MegaScenes account. The initial renderer synthesizes and mixes the composition locally; it does not call a third-party media model.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
