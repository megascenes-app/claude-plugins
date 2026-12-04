# New Year Card Maker

# New Year Card Maker


Helps you shape the prompt for your new year card: you and Claude write the brief together in the chat — the subject, the style, the mood and the details that matter. The price check is free, and the MegaScenes Studio opens where you create the finished new year card with your credits.

## How it works
1. Describe what you want: the plugin helps you and Claude shape the brief, from the subject to the details that make it yours.
2. The price check runs on the brief at no cost, so you see the credits before anything starts.
3. The Studio link takes you into your MegaScenes account: your brief is the starting point there, you choose the plan and create the finished new year card with your credits.

Limits: the finished new year card runs in your MegaScenes account with your credits. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install new-year-card@megascenes
```

## Connecting
- New Year Card Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/new-year-card/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each New Year card uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- The New Year cards show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A Happy New Year 2027 card with gold fireworks from the Rossi family"
- "A New Year card for my clients: thank you and best wishes for 2027"
- "A calm New Year card with a winter sunrise and the words New beginnings"

## Data and privacy
What you give for the New Year card (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
