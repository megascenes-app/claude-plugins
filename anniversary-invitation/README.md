# Anniversary Party Invitations

# Anniversary Party Invitations


Helps you shape the prompt for your anniversary invitation: you and Claude write the brief together in the chat — the subject, the style, the mood and the details that matter. The price check is free, and the MegaScenes Studio opens where you create the finished anniversary invitation with your credits.

## How it works
1. Describe what you want: the plugin helps you and Claude shape the brief, from the subject to the details that make it yours.
2. The price check runs on the brief at no cost, so you see the credits before anything starts.
3. The Studio link takes you into your MegaScenes account: your brief is the starting point there, you choose the plan and create the finished anniversary invitation with your credits.

Limits: the finished anniversary invitation runs in your MegaScenes account with your credits. Not for sexual or adult content or for real people's likeness.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install anniversary-invitation@megascenes
```

## Connecting
- Anniversary Party Invitations talks to the MegaScenes server at `https://megascenes.com/api/claude/anniversary-invitation/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each anniversary party invitation uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- The anniversary party invitations show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "A golden 50th anniversary party invitation for Rosa & Giorgio, Saturday 12 June 2027"
- "A silver and white invitation for the 25th anniversary of Anna and Luca"
- "A romantic floral invitation for the 10th anniversary party of Elena and Marco"

## Data and privacy
What you give for the anniversary party invitation (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
