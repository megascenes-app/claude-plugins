# Song Generator — MegaScenes

Mix a voice recording already in the library with accompaniment audio already in the library, adjusting voice and accompaniment levels. It does not create speech or music from a prompt. The file is saved in your MegaScenes library and returned as `file_url`.

## What it does

- **arrange_vocals** takes `voice_asset_id`, `accompaniment_asset_id` and optional `voice_gain` and `accompaniment_gain`. It mixes the person's supplied audio files and returns the finished file.
- **get_account** shows your email, plan and credit balance.

The initial renderer mixes supplied audio files locally; it does not create speech or music from a prompt or call a third-party media model.

## Install

```
/plugin install vocal-arranger-megascenes --marketplace megascenes-app/claude-plugins
```

## Connect

The plugin connects to `https://megascenes.com/api/claude/vocal-arranger-ms/mcp`. Sign in to MegaScenes, or create an account, the first time Claude uses it.

## Data

The supplied brief/files and rendered output are stored in your MegaScenes account. The initial renderer mixes supplied audio files locally; it does not create speech or music from a prompt or call a third-party media model.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
