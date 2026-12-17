# Song Composer

Set the supplied lyrics to an instrumental composition. The initial version uses a local speech synthesizer for the vocal, not singing. The file is saved in your MegaScenes library and returned as `file_url`.

## What it does

- **create_song** takes lyrics, genre, mood and optional tempo and returns a finished spoken-vocal song.
- **get_account** shows your email, plan and credit balance.

The initial renderer uses a local speech synthesizer for the words and code synthesis for the accompaniment, without a third-party media model.

## Install

```
/plugin install song-composer-studio --marketplace megascenes-app/claude-plugins
```

## Connect

The plugin connects to `https://megascenes.com/api/claude/song-composer/mcp`. Sign in to MegaScenes, or create an account, the first time Claude uses it.

## Data

The brief and rendered file are stored in your MegaScenes account. The initial renderer uses a local speech synthesizer for the words and code synthesis for the accompaniment, without a third-party media model.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
