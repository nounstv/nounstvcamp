// /robots.txt — o Camp está fora do índice (noindex no layout e no header
// X-Robots-Tag, 12/12/2026). Nada é bloqueado aqui de propósito: o Google
// precisa rastrear as páginas para ler o noindex e tirá-las do índice.
// Sem sitemap pelo mesmo motivo (não anunciar URLs que não devem indexar).
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/new/"] }],
  };
}
