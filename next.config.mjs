/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  compress: true,
  poweredByHeader: false,
  async headers() {
    const locked = [
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
    ]
    const noindex = { key: 'X-Robots-Tag', value: 'noindex, nofollow' }
    return [
      { source: '/hotels', headers: locked },
      { source: '/hotels/:path*', headers: locked },
      { source: '/booking', headers: [...locked, noindex] },
      { source: '/booking/:path*', headers: [...locked, noindex] },
      { source: '/ops-6831ad7fe284', headers: [noindex] },
      { source: '/ops-6831ad7fe284/:path*', headers: [noindex] },
      { source: '/dates-c5a69c7e1fa5', headers: [noindex] },
      { source: '/dates-c5a69c7e1fa5/:path*', headers: [noindex] },
      { source: '/test', headers: [noindex] },
    ]
  },
  async rewrites() {
    return [
      // Unlisted reservations console (static page in public/)
      { source: '/booking', destination: '/booking/index.html' },
      // Public hotel booking page (static page in public/)
      { source: '/hotels', destination: '/hotels/index.html' },
      // Private ops dashboard (unlisted path, gated by access code)
      { source: '/ops-6831ad7fe284', destination: '/ops-6831ad7fe284/index.html' },
      // Private Algerian-dates business brief (unlisted path, gated by access code)
      { source: '/dates-c5a69c7e1fa5', destination: '/dates-c5a69c7e1fa5/index.html' },
    ]
  },
}

export default nextConfig