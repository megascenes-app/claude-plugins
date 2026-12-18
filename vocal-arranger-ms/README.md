# Vocal Arranger

Mix supplied lyrics, spoken by a local speech synthesizer, over accompaniment audio already in the library. The initial version does not compose new music. The file is saved in your MegaScenes library and returned as `file_url`.

## What it does

- **arrange_vocals** takes lyrics and an accompaniment audio asset_id from the library and returns a spoken-vocal mix over supplied accompaniment.
- **get_account** shows your email, plan and credit balance.

The initial renderer uses a local speech synthesizer and audio mixing; it does not call a music-generation model.

## Install

```
/plugin install vocal-arranger-ms --marketplace megascenes-app/claude-plugins
```

## Connect

The plugin connects to `https://megascenes.com/api/claude/vocal-arranger-ms/mcp`. Sign in to MegaScenes, or create an account, the first time Claude uses it.

## Data

The supplied brief/files and rendered output are stored in your MegaScenes account. The initial renderer uses a local speech synthesizer and audio mixing; it does not call a music-generation model.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
