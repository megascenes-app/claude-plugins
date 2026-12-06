---
name: photo-collage-builder
description: Use when the person wants to put several of their own photos together into one collage sheet (a grid or a strip), wants to see which photos are in their MegaScenes library, or asks about their MegaScenes account or credit balance.
---

# Photo Collage Builder by MegaScenes

This plugin works only with photos that are already in the person's MegaScenes library. It arranges them; it does not change, retouch or create any image.

## Tools

- `list_my_images` lists the photos in their library, newest first, each with its `asset_id`, size and a link. When the library is empty it returns the page where they can upload photos.
- `compose_collage_sheet` takes 2 to 14 of those `asset_id`s and a layout (`grid`, the default, or `strip`). It places every photo in an equal cell, exports one JPEG sheet, saves it in their library and returns `file_url`.
- `get_account` shows the email, plan and credit balance of the signed-in account.

## Making a collage

1. Call `list_my_images` and show the person what is there, so they can choose.
2. Agree on the photos (2 to 14) and the order, and on grid or strip.
3. Call `compose_collage_sheet` with the chosen `asset_ids` in that order.
4. Give them the `file_url`: the sheet is in their library and can be downloaded from there.

If fewer than two of their photos are in the library, say so and point them to the upload page that `list_my_images` returns.

## Examples

- "Put my four beach photos into one grid." → `list_my_images`, confirm the four, then `compose_collage_sheet` with `layout: "grid"`.
- "Make a strip of the three photos I uploaded today." → pick the three newest uploads, then `compose_collage_sheet` with `layout: "strip"`.
- "Which photos do I have in MegaScenes?" → `list_my_images`.
- "How many credits do I have left?" → `get_account`.
