# Retirement Card Maker

Retirement cards for a colleague, a friend or a parent, with their name, the years of work, your message and your signatures in the design.

## What it does
Give who the card is for, the years of work, the main line, a short message and how you sign it, and pick the look: elegant gold, beach and sunset, a golf course, a funny cartoon, minimal. You get a retirement card with your words set in the design, portrait, square or wide, ready to print, post or send. Give only the words you want printed on the card: no addresses or contact details are needed. For teams saying goodbye to a colleague, families celebrating a parent and friends starting a new chapter. Claude tells you the price first and delivers it in your MegaScenes account when you say yes.

**Where the file comes from:** every piece here is prepared inside your MegaScenes account as a paid service job. Nothing is made until you say yes, and the price in credits comes first.

Limitations: designs as image files; your text is passed to the model as written, so check the lettering in the result. It does not mail the cards or collect signatures from others. Making a file needs a signed-in MegaScenes account and runs in it; nothing is made until you confirm. Not for sexual or adult content or for real people's likeness. Files are saved in your MegaScenes library.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install retirement-card@megascenes
```

## Connecting
- Retirement Card Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/retirement-card/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each retirement card uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- The retirement cards show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Tools
| Tool | What it does |
|---|---|
| `list_retirement_card_models` | Models for retirement cards with settings and starting prices. Read-only. |
| `estimate_retirement_card_cost` | Exact price of one retirement card before it runs. Read-only. |
| `create_retirement_card` | Starts one retirement card in your account. Uses credits; needs sign-in. |
| `get_retirement_card` | Status and file links. Read-only. |
| `get_account` | Your plan and credit balance. Read-only. |

## Example prompts
- "An elegant gold retirement card for Maria, 35 years, signed From all of us in Accounting"
- "A funny cartoon retirement card that says Officially on permanent vacation"
- "A beach and sunset card for my dad: Happy Retirement, enjoy every sunrise"

## Data and privacy
What you give for the retirement card (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
