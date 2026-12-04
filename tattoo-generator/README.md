# Tattoo Generator

# Tattoo Generator


Helps you shape the prompt for your tattoo generator: you and Claude write the brief together in the chat — the subject, the style, the mood and the details that matter. The price check is free, and the MegaScenes Studio opens where you create the finished tattoo generator with your credits.

## How it works
1. Describe what you want: the plugin helps you and Claude shape the brief, from the subject to the details that make it yours.
2. The price check runs on the brief at no cost, so you see the credits before anything starts.
3. The Studio link takes you into your MegaScenes account: your brief is the starting point there, you choose the plan and create the finished tattoo generator with your credits.

Limits: the finished tattoo generator runs in your MegaScenes account with your credits.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install tattoo-generator@megascenes
```

## Connecting
- Tattoo Generator talks to the MegaScenes server at `https://megascenes.com/api/claude/tattoo/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each tattoo design uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- The tattoo designs show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A fine line wolf under a crescent moon for the forearm"
- "A Japanese koi fish, traditional style"
- "A minimalist lotus with the name Mia"

## Data and privacy
What you give for the tattoo design (the idea, the style and the placement) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
