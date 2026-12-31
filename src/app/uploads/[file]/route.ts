import { serverApiUrl } from "@/lib/config";

/** Photos uploaded in the admin app live on the API server; this serves them from our own address. */
export async function GET(_: Request, { params }: RouteContext<"/uploads/[file]">) {
  const { file } = await params;
  if (!/^[0-9a-f]{32}\.webp$/.test(file)) return new Response("Not found", { status: 404 });
  const res = await fetch(new URL(`/uploads/${file}`, serverApiUrl()), {
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  }).catch(() => null);
  if (!res?.ok) return new Response("Not found", { status: res?.status === 404 ? 404 : 502 });
  return new Response(res.body, {
    headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
