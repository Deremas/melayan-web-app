type JsonLdValue = Record<string, unknown> | Array<Record<string, unknown>>;

function serialize(value: JsonLdValue) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function JsonLd({ data }: { data: JsonLdValue }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialize(data) }} />;
}
