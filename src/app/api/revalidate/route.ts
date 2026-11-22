import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  const expected = process.env.REVALIDATE_SECRET ?? "";
  const received = req.headers.get("x-revalidate-secret") ?? "";

  if (!expected || received.length !== expected.length) {
    return NextResponse.json({ detail: "Unauthorized" }, { status: 401 });
  }

  const valid = crypto.timingSafeEqual(
    Buffer.from(received, "utf8"),
    Buffer.from(expected, "utf8")
  );
  if (!valid) {
    return NextResponse.json({ detail: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const tags: string[] = Array.isArray(body.tags) && body.tags.length ? body.tags : ["content"];

  for (const tag of tags) {
    revalidateTag(tag, "max");
  }

  return NextResponse.json({ revalidated: true, tags });
}
