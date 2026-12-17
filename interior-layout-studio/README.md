# Interior Layout Studio

Create a top-down furniture plan with labeled pieces, circulation and a coordinated material palette. The file is saved in your MegaScenes library and returned as `file_url`.

## What it does

- **create_interior_design** takes room type, style, color palette and optional notes and returns a finished top-down room plan.
- **get_account** shows your email, plan and credit balance.

The initial renderer composes the room plan from geometric shapes and text, without calling a third-party media model.

## Install

```
/plugin install interior-layout-studio --marketplace megascenes-app/claude-plugins
```

## Connect

The plugin connects to `https://megascenes.com/api/claude/interior-layout-studio/mcp`. Sign in to MegaScenes, or create an account, the first time Claude uses it.

## Data

The brief and rendered file are stored in your MegaScenes account. The initial renderer composes the room plan from geometric shapes and text, without calling a third-party media model.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
