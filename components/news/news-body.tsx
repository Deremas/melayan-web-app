function textFrom(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

export function NewsBody({ body }: { body: unknown }) {
  if (typeof body === "string") return <p>{body}</p>;
  if (Array.isArray(body)) return <>{body.map((block, index) => <Block value={block} key={index} />)}</>;
  if (body && typeof body === "object") {
    const record = body as Record<string, unknown>;
    const blocks = Array.isArray(record.blocks) ? record.blocks : Array.isArray(record.content) ? record.content : null;
    if (blocks) return <>{blocks.map((block, index) => <Block value={block} key={index} />)}</>;
    const text = textFrom(record.text) ?? textFrom(record.content);
    if (text) return <p>{text}</p>;
  }
  return null;
}

function Block({ value }: { value: unknown }) {
  if (typeof value === "string") return <p>{value}</p>;
  if (!value || typeof value !== "object") return null;
  const block = value as Record<string, unknown>;
  const type = textFrom(block.type)?.toLowerCase();
  const text = textFrom(block.text) ?? textFrom(block.content);
  if (!text) return null;
  if (type === "heading" || type === "h2") return <h2>{text}</h2>;
  if (type === "h3" || type === "subheading") return <h3>{text}</h3>;
  if (type === "quote") return <blockquote>{text}</blockquote>;
  return <p>{text}</p>;
}
