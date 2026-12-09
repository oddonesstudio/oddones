type CodeBlockProps = {
  code: string;
  language?: string;
  filename?: string;
};

export function CodeBlock({ code, language, filename }: CodeBlockProps) {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border bg-accent">
      {(filename || language) && (
        <div className="body-sm flex justify-between gap-4 border-b px-4 py-3 text-muted-foreground">
          <span>{filename}</span>
          <span>{language}</span>
        </div>
      )}

      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: Allow keyboard users to scroll overflowing code. */}
      <pre tabIndex={0} className="overflow-x-auto p-4 text-sm">
        <code>{code}</code>
      </pre>
    </div>
  );
}
