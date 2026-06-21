// https://nuxt.com/docs/api/configuration/nuxt-config
const siteUrl = 'https://grivox.io';
const title = 'Grivox — Documentación técnica que compartes con confianza';
const description = 'Crea documentación técnica organizada por workspaces y compártela con tus clientes mediante un link protegido. Gratis, con seguridad zero trust por documento y por sección.';

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      htmlAttrs: { lang: 'es' },
      title,
      meta: [
        { name: 'description', content: description },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#1f1c2e' },
        { name: 'robots', content: 'index, follow' },
        { name: 'keywords', content: 'documentación técnica, compartir documentación, GitBook alternativa, Confluence alternativa, zero trust, documentación para clientes' },

        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: siteUrl },
        { property: 'og:site_name', content: 'Grivox' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:image', content: `${siteUrl}/og-image.png` },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:locale', content: 'es_MX' },

        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
        { name: 'twitter:image', content: `${siteUrl}/og-image.png` },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'canonical', href: siteUrl },
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Grivox',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            description,
            url: siteUrl,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          }),
        },
      ],
    },
  },
})
