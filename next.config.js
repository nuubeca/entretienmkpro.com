/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Anciennes pages de service retirées : on évite les erreurs 404 sur les adresses déjà connues.
  async redirects() {
    return [
      {
        source: "/services/nettoyage-a-la-vapeur",
        destination: "/services/nettoyage-de-textiles",
        permanent: false,
      },
      {
        source: "/services/vehicule-a-domicile",
        destination: "/",
        permanent: false,
      },
    ];
  },
}

module.exports = nextConfig
