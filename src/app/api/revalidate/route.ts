import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";

const digest = (text: string) => createHash("sha256").update(text).digest();

/** Called by the API after every admin edit, so the public site updates at once. */
export async function POST(request: Request) {
  const expected = process.env.REVALIDATE_SECRET;
  const received = request.headers.get("x-revalidate-secret") ?? "";
  // Hashing first gives equal lengths, so the comparison takes the same time for any input.
  if (!expected || !timingSafeEqual(digest(received), digest(expected))) {
    return Response.json({ detail: "Unauthorized" }, { status: 401 });
  }
  revalidateTag("content", { expire: 0 });
  return Response.json({ revalidated: true });
}
