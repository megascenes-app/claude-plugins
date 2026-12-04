# Father's Day Card Maker

Father's Day cards for your dad, your grandpa or any father you love, with his name, your message and your signature in the design.

## What it does
Give who the card is for, the main line, a short message and how you sign it, and pick the look: classic navy and wood, vintage, mountains and fishing, a funny cartoon, minimal. You get a Father's Day card with your words set in the design, portrait, square or wide, ready to print, post or send. Give only the words you want printed on the card: no addresses or contact details are needed. For dads, grandpas, stepdads and every father you want to thank on Father's Day. Claude tells you the price first and delivers it in your MegaScenes account when you say yes.

**Where the file comes from:** every piece here is prepared inside your MegaScenes account as a paid service job. Nothing is made until you say yes, and the price in credits comes first.

Limitations: designs as image files; your text is passed to the model as written, so check the lettering in the result. It does not mail the cards. Making a file needs a signed-in MegaScenes account and runs in it; nothing is made until you confirm. Not for sexual or adult content or for real people's likeness. Files are saved in your MegaScenes library.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install fathers-day-card@megascenes
```

## Connecting
- Father's Day Card Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/fathers-day-card/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each Father's Day card uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- The Father's Day cards show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Tools
| Tool | What it does |
|---|---|
| `list_fathers_day_card_models` | Models for Father's Day cards with settings and starting prices. Read-only. |
| `estimate_fathers_day_card_cost` | Exact price of one Father's Day card before it runs. Read-only. |
| `create_fathers_day_card` | Starts one Father's Day card in your account. Uses credits; needs sign-in. |
| `get_fathers_day_card` | Status and file links. Read-only. |
| `get_account` | Your plan and credit balance. Read-only. |

## Example prompts
- "A classic navy and wood Father's Day card for Dad, signed Love, Mia"
- "A funny cartoon Father's Day card that says Thanks for all the dad jokes"
- "A vintage card with mountains for Grandpa Joe: Happy Father's Day 2027"

## Data and privacy
What you give for the Father's Day card (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
