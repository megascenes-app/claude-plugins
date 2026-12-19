# Brand Mark Studio

Install: `claude plugin install brand-logo-drawer@megascenes-app/claude-plugins`
Draw a clean vector symbol and wordmark from your name, preferred style and palette. The file is saved in your MegaScenes library and returned as `file_url`.

## What it does

- **create_logo** takes brand name, style, colors and optional symbol and returns a finished vector brand mark.
- **get_account** shows your email, plan and credit balance.

The initial renderer draws vector shapes and typography; it does not call a third-party media model.

## Install

```
/plugin install brand-logo-drawer --marketplace megascenes-app/claude-plugins
```

## Connect

The plugin connects to `https://megascenes.com/api/claude/brand-logo-drawer/mcp`. Sign in to MegaScenes, or create an account, the first time Claude uses it.

## Data

The supplied brief/files and rendered output are stored in your MegaScenes account. The initial renderer draws vector shapes and typography; it does not call a third-party media model.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
