import type { Metadata } from 'next'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function TestPage() {
  return (
    <div>
      <h1>Studio217 Test Page</h1>
      <p>If you can see this, the deployment is working!</p>
      <p>Timestamp: {new Date().toISOString()}</p>
    </div>
  )
}