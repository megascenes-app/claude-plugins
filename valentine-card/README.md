# Valentine Card Maker

Valentine's Day cards with their name, your message and your signature in the design, in the look you choose.

## What it does
Give who the card is for, the main line, a short message and how you sign it, and pick the look: romantic red roses, pink watercolor hearts, minimal line art, vintage, a funny cartoon. You get a Valentine's Day card with your words set in the design, portrait, square or wide, ready to print, post or send. Give only the words you want printed on the card: no addresses or contact details are needed. For your partner, a secret crush and the friends you love, on February 14th. Claude tells you the price first and delivers it in your MegaScenes account when you say yes.

**Where the file comes from:** every piece here is prepared inside your MegaScenes account as a paid service job. Nothing is made until you say yes, and the price in credits comes first.

Limitations: designs as image files; your text is passed to the model as written, so check the lettering in the result. It does not mail the cards. Making a file needs a signed-in MegaScenes account and runs in it; nothing is made until you confirm. Not for sexual or adult content or for real people's likeness. Files are saved in your MegaScenes library.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install valentine-card@megascenes
```

## Connecting
- Valentine Card Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/valentine-card/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each Valentine card uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- The Valentine cards show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Tools
| Tool | What it does |
|---|---|
| `list_valentine_card_models` | Models for Valentine cards with settings and starting prices. Read-only. |
| `estimate_valentine_card_cost` | Exact price of one Valentine card before it runs. Read-only. |
| `create_valentine_card` | Starts one Valentine card in your account. Uses credits; needs sign-in. |
| `get_valentine_card` | Status and file links. Read-only. |
| `get_account` | Your plan and credit balance. Read-only. |

## Example prompts
- "A romantic Valentine card with red roses for Sofia, signed Forever yours, Luca"
- "A funny cartoon Valentine card that says You are my favorite person"
- "A minimal line art Valentine card with the words Be mine"

## Data and privacy
What you give for the Valentine card (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
