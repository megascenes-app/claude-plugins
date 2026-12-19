# Chord Arranger

Install: `claude plugin install midi-chord-arranger@megascenes-app/claude-plugins`
Arrange explicit MIDI pitches, onsets and lengths into an instrumental audio file. The input is musical notation, not a text prompt for new music. The file is saved in your MegaScenes library and returned as `file_url`.

## What it does

- **arrange_midi_notes** takes explicit MIDI notes, instrument and optional tempo and returns an instrumental arrangement of supplied MIDI notes.
- **get_account** shows your email, plan and credit balance.

The initial renderer synthesizes the supplied notes locally; it does not call a music-generation model.

## Install

```
/plugin install midi-chord-arranger --marketplace megascenes-app/claude-plugins
```

## Connect

The plugin connects to `https://megascenes.com/api/claude/midi-chord-arranger/mcp`. Sign in to MegaScenes, or create an account, the first time Claude uses it.

## Data

The supplied brief/files and rendered output are stored in your MegaScenes account. The initial renderer synthesizes the supplied notes locally; it does not call a music-generation model.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
