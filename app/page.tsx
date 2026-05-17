export default function Home() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: '40px', maxWidth: '600px' }}>
      <h1>opener-email-starter</h1>
      <p>
        Send a test email via <code>POST /api/send</code> with <code>{'{ "to": "you@example.com" }'}</code>.
      </p>
    </main>
  )
}
