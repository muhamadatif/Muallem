import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const host = request.headers.get("host");
  if (host === "muallem-rho.vercel.app") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = "www.getmuallem.com";
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
