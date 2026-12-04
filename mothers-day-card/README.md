# Mother's Day Card Maker

Mother's Day cards for your mom, your grandma or any mother you love, with her name, your message and your signature in the design.

## What it does
Give who the card is for, the main line, a short message and how you sign it, and pick the look: soft pink florals, elegant gold, watercolor tulips, a funny cartoon, minimal. You get a Mother's Day card with your words set in the design, portrait, square or wide, ready to print, post or send. Give only the words you want printed on the card: no addresses or contact details are needed. For moms, grandmas, stepmoms and every mother you want to thank on Mother's Day. Claude tells you the price first and delivers it in your MegaScenes account when you say yes.

**Where the file comes from:** every piece here is prepared inside your MegaScenes account as a paid service job. Nothing is made until you say yes, and the price in credits comes first.

Limitations: designs as image files; your text is passed to the model as written, so check the lettering in the result. It does not mail the cards. Making a file needs a signed-in MegaScenes account and runs in it; nothing is made until you confirm. Not for sexual or adult content or for real people's likeness. Files are saved in your MegaScenes library.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install mothers-day-card@megascenes
```

## Connecting
- Mother's Day Card Maker talks to the MegaScenes server at `https://megascenes.com/api/claude/mothers-day-card/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each Mother's Day card uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- The Mother's Day cards show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Tools
| Tool | What it does |
|---|---|
| `list_mothers_day_card_models` | Models for Mother's Day cards with settings and starting prices. Read-only. |
| `estimate_mothers_day_card_cost` | Exact price of one Mother's Day card before it runs. Read-only. |
| `create_mothers_day_card` | Starts one Mother's Day card in your account. Uses credits; needs sign-in. |
| `get_mothers_day_card` | Status and file links. Read-only. |
| `get_account` | Your plan and credit balance. Read-only. |

## Example prompts
- "A soft pink floral Mother's Day card for Mom, signed Love, Luca and Sara"
- "A funny cartoon Mother's Day card that says Mom, you were right about everything"
- "A watercolor tulip card for Grandma Rosa: Happy Mother's Day 2027"

## Data and privacy
What you give for the Mother's Day card (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
