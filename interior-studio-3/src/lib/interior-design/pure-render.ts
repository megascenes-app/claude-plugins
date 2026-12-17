import { InsufficientCreditsError } from "@/lib/credits";
import { db } from "@/lib/db";
import { idempotentJobId } from "@/lib/jobs/create";
import { getUserJob, startGeneration, type CreateJobRequest } from "@/lib/jobs";
import { saveDraft } from "@/lib/drafts";
import { getModel } from "@/lib/models/catalog";
import { estimateCredits } from "@/lib/models/resolve";
import { jobView, missingCredits, quoteOffer, statusMessage, type ToolContext, type ToolResult } from "@/lib/mcp/tools";
import { renderInteriorDesign, type InteriorDesignInput } from "@/lib/interior-design/render";
import { PureVideoError } from "@/lib/video-generation/pure-errors";

export interface InteriorRequest {
  room_type: string;
  style: string;
  colors: string[];
  notes?: string;
  model_id?: string;
  expected_credits?: number;
  request_id?: string;
}

export function interiorJobRequest(request: InteriorRequest): CreateJobRequest {
  return {
    modelId: request.model_id || "kling-3.0-pro",
    mode: "t2i",
    prompt: `Interior design ${request.room_type.replace("_", " ")} in ${request.style} style with colors ${request.colors.join(", ")}. ${request.notes ?? ""}`,
    params: {
      aspect_ratio: "16:9",
    },
    referenceAssetIds: [] as string[],
    idempotencyKey: `interior-design:${request.request_id}`,
  };
}

export async function renderPublishedInterior(userId: number, request: InteriorRequest, ctx: ToolContext): Promise<ToolResult | { assetId: string; fileUrl: string }> {
  if (process.env.INTERIOR_DESIGN_GENERATIVE === "true" && request.request_id) {
    const existing = await getUserJob(userId, idempotentJobId(userId, `interior-design:${request.request_id}`));
    if (existing) {
      const view = await getPureVideoGeneration(userId, request.request_id, ctx);
      return { ...view, request_id: request.request_id, created: false, balance: null, credits_charged: existing.cost_credits };
    }
  }
  if (process.env.INTERIOR_DESIGN_GENERATIVE !== "true") {
    const result = await renderInteriorDesign(userId, request);
    return { assetId: result.assetId, fileUrl: result.fileUrl };
  }
  const req = interiorJobRequest(request);
  const modelId = req.modelId as string;
  const params = req.params as { aspect_ratio: string };
  const prompt = req.prompt as string;
  const credits = estimateCredits({ modelId, mode: "t2i", params, prompt, referenceCount: 0 }).credits;
  const modelName = getModel(modelId)?.name ?? modelId;

  if (request.expected_credits === undefined) {
    const offer = await quoteOffer(ctx, credits);
    if (!request.request_id) throw new PureVideoError("A request_id is required to price this video.");
    const draft = await saveDraft(userId, { modelId: req.modelId, mode: req.mode, params: req.params, prompt: req.prompt, referenceAssetIds: [] }, "chat", `claude-connector-interior-design:${request.request_id}`);
    const studioUrl = `${ctx.origin}/studio/guest-session?draft=${draft.id}`;
    return {
      state: "quote",
      request_id: request.request_id,
      model_id: req.modelId,
      model_name: modelName,
      credits,
      draft_id: draft.id,
      studio_url: studioUrl,
      ...offer.fields,
      checkout_url: studioUrl,
      message: `${modelName}: ${credits} credits for this layout.${offer.note} Open ${studioUrl} to see the prepared render, sign in and pay. It starts automatically after payment with this same request_id.`,
    };
  }
  if (request.expected_credits !== credits) {
    return { state: "price_changed", request_id: request.request_id, credits_required: credits, expected_credits: request.expected_credits, message: `This layout costs ${credits} credits, not ${request.expected_credits}. Nothing was started or charged.` };
  }
  try {
    const { job, balance, created } = await startGeneration(userId, req);
    return {
      ...(await getPureVideoGeneration(userId, request.request_id, ctx)),
      request_id: request.request_id,
      credits_charged: job.costCredits,
      balance,
      created,
    };
  } catch (err) {
    if (err instanceof InsufficientCreditsError) {
      const result = await missingCredits(ctx, userId, credits, err.available, { modelId, mode: "t2i", settings: params, prompt, inputAssetIds: [] as string[] });
      const draft = await db().query<{ id: string }>("SELECT id FROM generation_drafts WHERE user_id = $1 AND source = $2 AND consumed_at IS NULL", [userId, `claude-connector-interior-design:${request.request_id}`]);
      const studioUrl = draft.rows[0] ? `${ctx.origin}/studio/guest-session?draft=${draft.rows[0].id}` : result.checkout_url;
      return { ...result, request_id: request.request_id, checkout_url: studioUrl, studio_url: studioUrl };
    }
    throw err;
  }
}
