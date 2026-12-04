# Text to Speech

Text to speech: turn a script into natural voice-overs and narration in many voices and languages, delivered as audio files for videos, ads, podcasts and audiobooks.

## What it does
Paste or write the script, pick a voice (or let Claude suggest one), and get an audio file. The price depends on the length of the script and is shown first.

**Where the file comes from:** every piece here is prepared inside your MegaScenes account as a paid service job. Nothing is made until you say yes, and the price in credits comes first.

Up to 5,000 characters per run; longer scripts can be split into parts.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install text-to-speech@megascenes
```

## Connecting
- Text to Speech talks to the MegaScenes server at `https://megascenes.com/api/claude/voiceover/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each voice-over uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- The voice-over plays in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the link.

## Tools
| Tool | What it does |
|---|---|
| `list_voiceover_models` | Models for voice-overs with settings and starting prices. Read-only. |
| `estimate_voiceover_cost` | Exact price of one voice-over before it runs. Read-only. |
| `create_voiceover` | Starts one voice-over in your account. Uses credits; needs sign-in. |
| `get_voiceover` | Status and file links. Read-only. |
| `get_account` | Your plan and credit balance. Read-only. |

## Example prompts
- "Read this product description in a calm female voice"
- "A 30-second ad voice-over, energetic, American English"
- "Narrate the first chapter of my story in a deep male voice"

## Data and privacy
What you give for the voice-over (the script and the voice) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
