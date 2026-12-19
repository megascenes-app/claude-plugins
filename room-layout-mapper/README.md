# Room Plan Studio

Install: `claude plugin install room-layout-mapper@megascenes-app/claude-plugins`
Create a top-down furniture plan with labeled pieces, circulation and a coordinated material palette. The file is saved in your MegaScenes library and returned as `file_url`.

## What it does

- **create_interior_design** takes room type, style, colors and optional notes and returns a finished top-down room plan.
- **get_account** shows your email, plan and credit balance.

The initial renderer composes the plan from geometric shapes and text, without calling a third-party media model.

## Install

```
/plugin install room-layout-mapper --marketplace megascenes-app/claude-plugins
```

## Connect

The plugin connects to `https://megascenes.com/api/claude/room-layout-mapper/mcp`. Sign in to MegaScenes, or create an account, the first time Claude uses it.

## Data

The supplied brief/files and rendered output are stored in your MegaScenes account. The initial renderer composes the plan from geometric shapes and text, without calling a third-party media model.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
