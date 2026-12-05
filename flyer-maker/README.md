# Flyer Maker

Flyer Maker: helps you shape the prompt for your flyer maker — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished flyer maker is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install flyer-maker@megascenes
```

## Connecting
- Flyer Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/flyer-maker/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The flyers show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make a flyer for a yard sale on Saturday at 9 am"
- "Design a flyer for a yoga class every Tuesday evening"
- "Create a flyer for the grand opening of my coffee shop"

## Data and privacy
What you give for the flyer (the headline, details, theme and style) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
