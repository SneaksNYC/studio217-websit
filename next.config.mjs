/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  compress: true,
  poweredByHeader: false,
  async headers() {
    // Next.js and the static booking pages run inline scripts, so script-src keeps 'unsafe-inline'.
    // The booking engine sits behind a Cloudflare tunnel whose host changes; the private boards
    // fall back to the engine on the operations machine itself.
    const csp = ({ connect = [], style = [], font = [] } = {}) =>
      [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline'",
        ["style-src 'self' 'unsafe-inline'", ...style].join(' '),
        "img-src 'self' data: blob:",
        ["font-src 'self'", ...font].join(' '),
        ["connect-src 'self' https://*.trycloudflare.com https://*.studio217.ai", ...connect].join(' '),
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
      ].join('; ')
    const policy = (value) => ({ key: 'Content-Security-Policy', value })
    const localEngine = 'http://127.0.0.1:8077'
    const security = [
      policy(csp()),
      { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
      },
    ]
    const opsPolicy = policy(csp({ connect: [localEngine] }))
    const datesPolicy = policy(
      csp({
        connect: [localEngine],
        style: ['https://fonts.googleapis.com'],
        font: ['https://fonts.gstatic.com'],
      }),
    )
    const noindex = { key: 'X-Robots-Tag', value: 'noindex, nofollow' }
    // Later entries override earlier ones for the same header.
    return [
      { source: '/:path*', headers: security },
      { source: '/booking', headers: [noindex] },
      { source: '/booking/:path*', headers: [noindex] },
      { source: '/ops-6831ad7fe284', headers: [opsPolicy, noindex] },
      { source: '/ops-6831ad7fe284/:path*', headers: [opsPolicy, noindex] },
      { source: '/dates-c5a69c7e1fa5', headers: [datesPolicy, noindex] },
      { source: '/dates-c5a69c7e1fa5/:path*', headers: [datesPolicy, noindex] },
      { source: '/realestate-323e5caf5ab8', headers: [opsPolicy, noindex] },
      { source: '/realestate-323e5caf5ab8/:path*', headers: [opsPolicy, noindex] },
    ]
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.studio217.ai' }],
        destination: 'https://studio217.ai/:path*',
        permanent: true,
      },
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
      // Private workspace for a real-estate agent (unlisted path, gated by access code)
      { source: '/realestate-323e5caf5ab8', destination: '/realestate-323e5caf5ab8/index.html' },
    ]
  },
}

export default nextConfig