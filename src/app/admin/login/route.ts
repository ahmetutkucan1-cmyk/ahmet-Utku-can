import { timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { createAdminSession } from "@/lib/auth";

export async function POST(request: Request) {
  const data = await request.formData();
  const submitted = data.get("password");
  const expected = process.env.ADMIN_PASSWORD;
  if (typeof submitted !== "string" || !expected) return NextResponse.redirect(new URL("/admin?error=config",request.url));
  const a=Buffer.from(submitted), b=Buffer.from(expected);
  if (a.length!==b.length || !timingSafeEqual(a,b)) return NextResponse.redirect(new URL("/admin?error=1",request.url));
  try { await createAdminSession(); } catch { return NextResponse.redirect(new URL("/admin?error=config",request.url)); }
  return NextResponse.redirect(new URL("/admin/panel",request.url));
}
