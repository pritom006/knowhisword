import { NextResponse, type NextRequest } from "next/server";
import { decodeSession, SESSION_COOKIE } from "@/lib/auth/token";
import { parseChapter, parseRef, getBook } from "@/lib/bible/books";

/*
 * Runs before a page starts streaming, so it is the one place that can still
 * send a real 404 status or an HTTP redirect. The pages and layouts keep their
 * own checks as well: this only makes the status codes right for browsers,
 * crawlers and link checkers.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Bible references that can't exist get a true 404, not a soft one.
  if (pathname.startsWith("/bible/")) {
    const [book, chapter, verse, ...rest] = pathname.slice("/bible/".length).split("/").filter(Boolean);
    const valid =
      rest.length === 0 &&
      (verse !== undefined
        ? parseRef(book, chapter, verse) !== null
        : chapter !== undefined
          ? parseChapter(book, chapter) !== null
          : getBook(book) !== undefined);
    if (!valid) return NextResponse.rewrite(new URL("/_missing", request.url), { status: 404 });
    return NextResponse.next();
  }

  // Private areas redirect with a proper status before any HTML is sent.
  const session = decodeSession(request.cookies.get(SESSION_COOKIE)?.value);
  const back = encodeURIComponent(pathname + search);
  if (!session) return NextResponse.redirect(new URL(`/sign-in?next=${back}`, request.url));
  if (pathname.startsWith("/admin") && session.role !== "admin") {
    return NextResponse.redirect(new URL("/account?denied=admin", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/bible/:path+", "/account/:path*", "/admin/:path*"],
};
