# Interior Design Studio

Turn a room description into a finished layout with furniture arrangements, color schemes and style suggestions. The file is saved in your MegaScenes library and returned as `file_url`.

## What it does

- **create_interior_design** takes a room type (living room, bedroom, kitchen, bathroom, office), style (modern, minimalist, industrial, scandinavian, classic), color palette (2-4 colors) and optional notes. It renders a completed room layout with furniture arrangements, color schemes and style suggestions, without calling an AI media-generation model.
- **get_account** shows your email, plan and credit balance.

The output is the completed room layout, not a storyboard. A repeated `request_id` retrieves the same result; a render that is still running is retrieved through the same tool. The Studio is available separately for other media work.

## Install

```
/plugin install interior-design-studio --marketplace megascenes-app/claude-plugins
```

## Connect

The plugin connects to `https://megascenes.com/api/claude/interior-design/mcp`. Sign in to MegaScenes, or create an account, the first time Claude uses it.

## Data

The brief and the rendered file are stored in your MegaScenes account. No third-party media model is called by this endpoint.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
