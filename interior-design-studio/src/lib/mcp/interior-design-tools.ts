import { ToolInputError } from "@/lib/mcp/tools";
import { renderPublishedInterior, type InteriorRequest } from "@/lib/interior-design/pure-render";
import { getAccount } from "@/lib/mcp/account";

export function interiorDesignTools(DIRECTORY_ACCOUNT_TOOL: string) {
  return [
    {
      name: "create_interior_design",
      description: "Create a room layout with furniture arrangements, color schemes and style suggestions. For one visual shot you can pass a full description instead of room_type. The renderer makes a completed layout from those details.",
      inputSchema: {
        type: "object",
        properties: {
          room_type: { type: "string", enum: ["living_room", "bedroom", "kitchen", "bathroom", "office"], description: "Type of room to design" },
          style: { type: "string", enum: ["modern", "minimalist", "industrial", "scandinavian", "classic"], description: "Design style" },
          colors: { type: "array", items: { type: "string" }, description: "2-4 hex colors for the palette" },
          notes: { type: "string", description: "Optional notes about the room" },
          request_id: { type: "string", description: "Optional request_id to retrieve a running render" },
          expected_credits: { type: "number", description: "Optional exact price to confirm" },
        },
        required: ["room_type", "style", "colors"],
      },
      run: async (args: Record<string, unknown>, ctx: { userId: number; origin: string }) => {
        const request = args as InteriorRequest;
        const result = await renderPublishedInterior(ctx.userId, request, ctx);
        if ("fileUrl" in result) {
          const fileUrl = `${ctx.origin}${result.fileUrl}`;
          return {
            state: "layout_created",
            asset_id: result.assetId,
            file_url: fileUrl,
            library_url: `${ctx.origin}/library`,
            message: `Interior design layout created. Download: ${fileUrl}`,
          };
        }
        return result;
      },
    },
    {
      name: DIRECTORY_ACCOUNT_TOOL,
      description: "Get the person's email, plan and credit balance.",
      inputSchema: { type: "object", properties: {} },
      run: async (_args: Record<string, unknown>, ctx: { userId: number }) => getAccount(ctx.userId),
    },
  ];
}
