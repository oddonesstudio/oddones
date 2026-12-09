import { draftMode } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  (await draftMode()).disable();

  const requestUrl = new URL(request.url);
  const redirect = requestUrl.searchParams.get("redirect");

  if (redirect?.startsWith("/")) {
    const destination = new URL(redirect, requestUrl);

    if (destination.origin === requestUrl.origin) {
      return NextResponse.redirect(destination);
    }
  }

  return NextResponse.redirect(new URL("/", requestUrl));
}
