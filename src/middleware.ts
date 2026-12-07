import { NextResponse, type NextRequest } from "next/server";

const getPreferredLanguage = (header: string | null) => {
  if (!header) return "";

  const [best] = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((param) => param.trim().startsWith("q="));
      const weight = q ? parseFloat(q.trim().slice(2)) : 1;
      return { tag: tag.trim().toLowerCase(), weight: Number.isNaN(weight) ? 0 : weight };
    })
    .filter(({ tag }) => tag)
    .sort((a, b) => b.weight - a.weight);

  return best?.tag ?? "";
};

export const middleware = (request: NextRequest) => {
  if (request.nextUrl.pathname !== "/") return NextResponse.next();

  const language = getPreferredLanguage(request.headers.get("accept-language"));
  const locale = language.split("-")[0] === "ru" ? "ru" : "en";

  return NextResponse.redirect(new URL(`/${locale}`, request.url), 307);
};

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"],
};
