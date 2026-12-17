---
name: interior-design
description: "Use when the person wants a room layout with furniture arrangements, color schemes and style suggestions: create a finished layout with MegaScenes and give them its file link."
---

# Interior Design Studio

Turn the person's room description into a finished layout. Each room has a type (living room, bedroom, kitchen, bathroom, office), style (modern, minimalist, industrial, scandinavian, classic), color palette (2-4 colors) and optional notes. The tool renders the completed layout with furniture arrangements, color schemes and style suggestions. It does not ask you to prepare a later generation job.

## Tools

- `create_interior_design` takes `room_type`, `style`, `colors` (2-4 hex colors) and optional `notes`. It returns `file_url` for the completed layout and saves it in the person's library.
- `get_account` shows the person's email, plan and credit balance when they ask.

## How to use it

1. Ask for the room type, style and color palette if they are not clear.
2. Break the room into zones (seating, dining, workspace, storage) and suggest furniture for each zone.
3. Call `create_interior_design` and give the person the `file_url`. That is the finished layout, not a draft or a prompt for another service.

## Examples

- "Design a modern living room with grey and white tones." → room_type: "living_room", style: "modern", colors: ["#808080", "#ffffff"], zones: seating area with sofa and coffee table, entertainment center with TV stand.
- "Scandinavian bedroom with light wood and white." → room_type: "bedroom", style: "scandinavian", colors: ["#f5f5dc", "#ffffff"], zones: bed with nightstands, wardrobe, reading corner with armchair.
- "Industrial kitchen with dark metal and concrete." → room_type: "kitchen", style: "industrial", colors: ["#2f4f4f", "#696969"], zones: cooking area with island, dining area with metal table, storage with open shelving.
