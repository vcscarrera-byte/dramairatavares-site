/**
 * Injeta um bloco de dados estruturados schema.org no HTML renderizado no
 * servidor — sai no HTML estático mesmo dentro de componentes client.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
