# Video Merger

Video Merger joins 2 to 10 videos that are already in your MegaScenes library into one MP4, in the order you choose. Each clip can be trimmed to a start and end second, and the same video can be used more than once. Clips are fitted to one frame (the first clip's shape, at most 1080p) at 30 fps, with their sound kept. The result, up to 5 minutes long, is saved back to your library with a download link. Your footage is cut and joined as it is: nothing is generated or enhanced.

It also lists the videos in your library and shows your account email, plan and credit balance.

Requires a MegaScenes account; Claude asks you to sign in the first time.

## What you can ask

- "Join my three beach clips into one video."
- "Use only the first 10 seconds of the intro clip, then the whole interview."
- "Which videos do I have in MegaScenes?"
- "How many credits do I have left?"

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install video-merger@megascenes
```
