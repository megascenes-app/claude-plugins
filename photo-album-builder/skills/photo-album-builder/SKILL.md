---
name: photo-album-builder
description: Use whenever the person asks for a photo album page, or for things like photo album sheet, picture album page or family album grid. Helps them pick the photos from their library and exports the finished album sheet for their MegaScenes account.
---

# Photo Album Builder by MegaScenes

The person wants an album sheet from their own pictures. Build it with them:

1. Ask which photos they want together, and the layout: a neat grid or a single strip.
2. Call `list_my_images` so they can pick from their library.
3. Call `compose_collage_sheet` with the chosen photos (2 to 14). It arranges their own photos and exports the finished sheet — it returns the file link.
4. Give them that link: the sheet is saved in their library, and they can download it from there.
