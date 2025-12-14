// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     domains: [],
//   },
//   experimental: {
//     optimizeCss: true,
//   },
// }

// module.exports = nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
