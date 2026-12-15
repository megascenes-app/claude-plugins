# Video Generator by MegaScenes

Turn an idea or script into a structured video project and get a short MP4 preview of its scene cards. Edit the project scene by scene, export the storyboard, or open a scene in MegaScenes to create the final footage.

## What it does

- **create_video_project**: saves title, aspect ratio (9:16, 16:9 or 1:1), target duration, style and 1 to 20 scenes. Each scene has narration or on-screen text, duration, visual direction, camera direction, transition and optional files from your library. It returns the project and `file_url` for a short MP4 preview of the scene cards. The preview is not the final AI-generated video.
- **update_video_scene**: changes one scene or its position; the other scenes stay unchanged.
- **export_video_storyboard**: returns the complete storyboard as Markdown, including the files chosen, what is still missing and the project link.
- **get_account**: your email, plan and credit balance.

The project page opens each scene in MegaScenes with its visual direction and camera ready for the Studio. The price is shown before you create the scene.

## Connect

The plugin connects to `https://megascenes.com/api/claude/video-previewer/mcp`. You sign in to MegaScenes (or create an account) the first time Claude uses it.

## Data

Projects and preview files are stored in your MegaScenes account and can be opened only by you. Files are used only when you choose them from your own library. The preview is composed from the project text without calling a media-generation model.

- Privacy: https://megascenes.com/legal/privacy
- Terms: https://megascenes.com/legal/terms
- Support: https://megascenes.com/support
