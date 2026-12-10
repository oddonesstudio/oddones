type SheetEmbedProps = {
  caption?: string;
  title: string;
  url: string;
};

export function SheetEmbed({ caption, title, url }: SheetEmbedProps) {
  let embedUrl: URL;

  try {
    embedUrl = new URL(url);
  } catch {
    return null;
  }

  if (
    embedUrl.protocol !== "https:" ||
    embedUrl.hostname !== "docs.google.com" ||
    !embedUrl.pathname.startsWith("/spreadsheets/") ||
    !embedUrl.pathname.endsWith("/pubhtml")
  ) {
    return null;
  }

  embedUrl.searchParams.set("widget", "false");
  embedUrl.searchParams.set("headers", "false");
  embedUrl.searchParams.set("chrome", "false");

  return (
    <figure className="flex min-w-0 flex-col gap-3">
      <iframe
        title={title}
        src={embedUrl.toString()}
        loading="lazy"
        className="min-h-80 w-full rounded-2xl border"
      />

      {caption && <figcaption className="body-sm text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}
