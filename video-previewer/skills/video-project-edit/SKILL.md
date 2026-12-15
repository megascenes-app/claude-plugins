---
name: video-project-edit
description: "Use when the person wants to change a MegaScenes video project already saved: a scene's narration, text, length, visual direction, camera, transition or files, the order of the scenes, or a new storyboard after the changes."
---

# Editing a MegaScenes video project

Each change goes to one scene at a time and leaves the other scenes as they are. The project keeps its `project_id` and its page: give the person the same `project_url` after a change.

## Tools

- `update_video_scene` takes the `project_id`, the `scene` number (1 = first) and only the fields to change: `title`, `narration`, `duration_sec`, `visual_direction`, `camera_direction`, `transition`, `asset_ids` (files from their own MegaScenes library; an empty list removes them). With `move_to` it moves the scene to a new place in the order. It returns the updated project and what is still to do.
- `export_video_storyboard` returns the updated storyboard as Markdown, with the project link.
- `create_video_project` starts a new project instead, when the person wants a different video rather than a change.
- `get_account` shows the email, plan and credit balance of the signed-in account.

## Changing a project

1. Find the scene they mean by its number or title in the last project you received; ask when it is not clear.
2. Call `update_video_scene` once per scene, with only the fields that change. To reorder, give `move_to`.
3. Tell them what changed, with the new total length when a length changed.
4. When they want the document, call `export_video_storyboard` and show the Markdown as it is.

## Examples

- "Make the second scene shorter, 3 seconds." → `update_video_scene` with `scene: 2`, `duration_sec: 3`.
- "Change the voice-over of the last scene to 'See you there'." → `update_video_scene` with that scene number and `narration`.
- "Put the logo shot first." → `update_video_scene` with the logo scene's number and `move_to: 1`.
- "Use my beach clip in scene 3." → `update_video_scene` with `scene: 3` and that file's `asset_ids`.
- "Export the storyboard again." → `export_video_storyboard`.
