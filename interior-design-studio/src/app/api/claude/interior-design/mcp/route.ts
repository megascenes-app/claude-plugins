import { hostForUseCase } from "@/lib/mcp/hosts";
import { createMcpHandlers } from "@/lib/mcp/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ useCase: string }> };

// One Claude endpoint per use case (/api/claude/interior-design/mcp, ...): same sign-in, tools of that use case.
const handlers = new Map<string, ReturnType<typeof createMcpHandlers>>();
async function handlersFor(ctx: Ctx) {
  const { useCase } = await ctx.params;
  const host = hostForUseCase("claude", useCase);
  if (!host) return null;
  let h = handlers.get(host.id);
  if (!h) handlers.set(host.id, (h = createMcpHandlers(host)));
  return h;
}

const notFound = () => Response.json({ error: "not_found" }, { status: 404 });

export async function POST(req: Request, ctx: Ctx) {
  return (await handlersFor(ctx))?.POST(req) ?? notFound();
}

export async function GET(_req: Request, ctx: Ctx) {
  return (await handlersFor(ctx))?.GET() ?? notFound();
}

export async function OPTIONS(_req: Request, ctx: Ctx) {
  return (await handlersFor(ctx))?.OPTIONS() ?? notFound();
}
