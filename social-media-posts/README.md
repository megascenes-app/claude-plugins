# Social Media Posts

Social Media Posts: helps you shape the prompt for your social media posts — you and Claude write the brief together in the chat, from the subject to the details that matter — then it hands back the ready-to-run version for your MegaScenes account.

Limits: the finished social media posts is created in your MegaScenes account.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install social-media-posts@megascenes
```

## Connecting
- Social Media Posts talks to the MegaScenes server at `https://megascenes.com/api/claude/social-post/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- The social media posts show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Example prompts
- "Make an Instagram post that says Grand opening this Saturday"
- "Design a story announcing our summer sale, 30% off"
- "Create a quote post with Small steps every day"

## Data and privacy
What you give for the social media post (the message, details, theme and style) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
