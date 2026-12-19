---
name: midi-arrangement-megascenes
description: "Use when the person wants an instrumental arrangement of supplied MIDI notes: create the finished file with MegaScenes and give them its file link."
---

# Chord Arranger

Arrange explicit MIDI pitches, onsets and lengths into an instrumental audio file. The input is musical notation, not a text prompt for new music.

## Tools

- `arrange_midi_notes` takes explicit MIDI notes, instrument and optional tempo and returns `file_url` for the finished file in the person's library.
- `get_account` shows the person's email, plan and credit balance when they ask.

## How to use it

1. Ask for any missing details or supplied media required by the request.
2. Call `arrange_midi_notes` with the complete request and give the person the `file_url`. That is the finished file, not a draft or a prompt for another service.
