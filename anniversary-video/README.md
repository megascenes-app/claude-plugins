# Anniversary Video Maker

# Anniversary Video Maker


Helps you shape the prompt for your anniversary video: you and Claude write the brief together in the chat — the subject, the style, the mood and the details that matter. The price check is free, and the MegaScenes Studio opens where you create the finished anniversary video with your credits.

## How it works
1. Describe what you want: the plugin helps you and Claude shape the brief, from the subject to the details that make it yours.
2. The price check runs on the brief at no cost, so you see the credits before anything starts.
3. The Studio link takes you into your MegaScenes account: your brief is the starting point there, you choose the plan and create the finished anniversary video with your credits.

Limits: the finished anniversary video runs in your MegaScenes account with your credits. Not for sexual or adult content.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install anniversary-video@megascenes
```

## Connecting
- Anniversary Video Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/anniversary-video/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each clip uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- Clips take one to a few minutes: Claude checks on progress, and the clip plays in a viewer in the chat where Claude supports interactive apps (a link in Claude Code).

## Example prompts
- "An anniversary video of a couple dancing in their kitchen at night"
- "A candlelit dinner video for our 10th anniversary, tall for stories"
- "Bring the photo of us in my MegaScenes library to life"

## Data and privacy
What you give for the clip (the picture you pick from your library, if any, and the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
