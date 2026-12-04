# Birthday Invitations

Birthday party invitations with the name, the date, the time and the place on them, in the party theme you choose.

## What it does
Give whose birthday it is, the party details you want printed and a theme: under the sea, a space mission, a garden tea party, an 80s disco, black and gold. You get an invitation with your words set in the design, portrait to print or tall to send from your phone. Give only the words you want printed on the invitation: no guest list or contact details are needed. For parents and hosts getting ready for a birthday party, a milestone celebration or a surprise party. Claude tells you the price first and delivers it in your MegaScenes account when you say yes.

**Where the file comes from:** every piece here is prepared inside your MegaScenes account as a paid service job. Nothing is made until you say yes, and the price in credits comes first.

Limitations: designs as image files; your text is passed to the model as written, so check the lettering in the result. It does not send the invitations, keep guest lists or track replies. Party themes are original, not characters or brands owned by others. Making a file needs a signed-in MegaScenes account and runs in it; nothing is made until you confirm. Not for sexual or adult content or for real people's likeness. Files are saved in your MegaScenes library.

## Install
In Claude Code:
```
/plugin marketplace add megascenes-app/claude-plugins
/plugin install birthday-invitation@megascenes
```

## Connecting
- Birthday Invitations talks to the MegaScenes server at `https://megascenes.com/api/claude/birthday-invitation/mcp` (Streamable HTTP).
- Connecting opens MegaScenes: sign in, create an account, or continue without one and add your email when you pay (OAuth with PKCE). Then you come straight back to the chat.
- Each birthday invitation uses credits from your MegaScenes account and is priced before it runs; new accounts can start with a low-cost trial week.
- The birthday invitations show in a viewer in the chat where Claude supports interactive apps; in Claude Code you get the links.

## Tools
| Tool | What it does |
|---|---|
| `list_birthday_invitation_models` | Models for birthday invitations with settings and starting prices. Read-only. |
| `estimate_birthday_invitation_cost` | Exact price of one birthday invitation before it runs. Read-only. |
| `create_birthday_invitation` | Starts one birthday invitation in your account. Uses credits; needs sign-in. |
| `get_birthday_invitation` | Status and file links. Read-only. |
| `get_account` | Your plan and credit balance. Read-only. |

## Example prompts
- "A space mission birthday party invitation, Saturday at 4 pm"
- "An elegant black and gold invitation for a surprise birthday party"
- "An under the sea birthday invitation for a pool party on Sunday"

## Data and privacy
What you give for the birthday invitation (the details you give) goes to MegaScenes, stays in your MegaScenes account with the finished file, and is passed to the model provider that makes it. The plugin has no hooks or local scripts and sends nothing else.
- Privacy policy: https://megascenes.com/legal/privacy
- Terms of service: https://megascenes.com/legal/terms
- Documentation: https://megascenes.com/connectors#claude
- Support: https://megascenes.com/support
