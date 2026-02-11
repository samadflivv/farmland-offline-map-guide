// /** @type {import('next').NextConfig} */
// const withPWA = require('next-pwa')({
//   dest: 'public',
//   register: true,
//   skipWaiting: true,
//   disable: process.env.NODE_ENV === 'development'
// });

// const nextConfig = {
//   reactStrictMode: true,
//   env: {
//     NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
//   }
// };

// module.exports = withPWA(nextConfig);









const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: false, // Changed from process.env.NODE_ENV === 'development'
  runtimeCaching: [
    {
      urlPattern: /^https:\/\/maps\.googleapis\.com\/.*/i,
      handler: 'CacheFirst',
      options: {
        cacheName: 'google-maps',
        expiration: {
          maxEntries: 50,
          maxAgeSeconds: 30 * 24 * 60 * 60 // 30 days
        }
      }
    }
  ]
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

module.exports = withPWA(nextConfig);



// next.config.js
//
// 
// 
// 
// 
// 
// 
// 
// 
//  const withPWA = require('next-pwa')({
//   dest: 'public',
//   register: true,
//   skipWaiting: true,
//   disable: process.env.NODE_ENV === 'development',
//   runtimeCaching: [
//     {
//       urlPattern: /\/map-tiles\/.*/,
//       handler: 'CacheFirst',
//       options: {
//         cacheName: 'map-tiles',
//         expiration: {
//           maxEntries: 200,
//           maxAgeSeconds: 30 * 24 * 60 * 60
//         }
//       }
//     }
//   ]
// });