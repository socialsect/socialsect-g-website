import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isBlockedBot } from "@/lib/bot-block";

export function middleware(request: NextRequest) {
  const userAgent = request.headers.get("user-agent");

  if (isBlockedBot(userAgent)) {
    return new NextResponse("Access denied. Automated access is not permitted.", {
      status: 403,
      headers: {
        "Content-Type": "text/plain",
        "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet, noimageindex",
      },
    });
  }

  const response = NextResponse.next();
  response.headers.set(
    "X-Robots-Tag",
    "noindex, nofollow, noarchive, nosnippet, noimageindex"
  );
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?|ttf|eot)$).*)",
  ],
};
