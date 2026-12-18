
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();
  const password = formData.get("password");

  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword) {
    return NextResponse.json(
      { error: "Yönetici şifresi ayarlanmamış." },
      { status: 500 }
    );
  }

  if (password !== adminPassword) {
    return NextResponse.redirect(
      new URL("/admin?error=1", request.url)
    );
  }

  const response = NextResponse.redirect(
    new URL("/admin/panel", request.url)
  );

  response.cookies.set("admin_session", "authenticated", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8
  });

  return response;
}
