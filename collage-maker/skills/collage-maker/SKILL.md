---
name: collage-maker
description: Use whenever the person asks for a photo collage, or for things like photo collage, picture grid or mood board. Helps them pick the photos from their library and exports the finished collage sheet for their MegaScenes account.
---

# Collage Maker by MegaScenes

The person wants a photo collage from their own pictures. Build it with them:

1. Ask which photos they want together, and the layout: a neat grid or a single strip.
2. Call `list_my_images` so they can pick from their library, or `prepare_collage_draft` if they first want to see how the sheet is composed.
3. Call `compose_collage_sheet` with the chosen photos (2 to 14). It arranges their own photos and exports the finished sheet — it returns the file link.
4. Give them that link: the sheet is saved in their library, and they can download it from there.
