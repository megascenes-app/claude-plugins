# Clip Editing Studio

Install: `claude plugin install video-trim-studio@megascenes-app/claude-plugins`
Trim and transform a video already in the library into a finished MP4. The file is saved in your MegaScenes library and returned as `file_url`.

## What it does

- **edit_video** takes a library video asset_id, editing actions and output settings and returns an edited MP4 from your own video.
- **get_account** shows your email, plan and credit balance.

The initial renderer edits the supplied video locally with ffmpeg; it does not call a third-party media model.

## Install

```
/plugin install video-trim-studio --marketplace megascenes-app/claude-plugins
```

## Connect

The plugin connects to `https://megascenes.com/api/claude/video-trim-studio/mcp`. Sign in to MegaScenes, or create an account, the first time Claude uses it.

## Data

The supplied brief/files and rendered output are stored in your MegaScenes account. The initial renderer edits the supplied video locally with ffmpeg; it does not call a third-party media model.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
