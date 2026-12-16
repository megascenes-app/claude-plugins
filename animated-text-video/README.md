# Animated Text Video — MegaScenes

Turn a short brief into a finished MP4: animated title cards, accent shapes, progress animation and transitions. The file is saved in your MegaScenes library and returned as `file_url`.

## What it does

- **create_motion_video** takes a title, aspect ratio (9:16, 16:9 or 1:1), style (kinetic, minimal or bold) and 1 to 8 shots with a headline, body and optional accent color. For one visual shot you can pass a full `prompt` instead of `scenes`. The motion-graphics renderer makes a completed short clip from those shots. An optional `request_id` makes a retry or a later retrieval use the same request. If a render returns a price, the person confirms that exact price before it starts.
- **get_account** shows your email, plan and credit balance.

The motion-graphics output is the completed clip, not a storyboard. A repeated `request_id` retrieves the same result; a render that is still running is retrieved through the same tool. The Studio is available separately for other media work.

## Install

```
/plugin install motion-graphics-studio --marketplace megascenes-app/claude-plugins
```

## Connect

The plugin connects to `https://megascenes.com/api/claude/motion-studio/mcp`. Sign in to MegaScenes, or create an account, the first time Claude uses it.

## Data

The brief and the rendered file are stored in your MegaScenes account. The motion-graphics renderer uses code-drawn cards and transitions. If another renderer is enabled for your request, its price is shown before it starts.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
