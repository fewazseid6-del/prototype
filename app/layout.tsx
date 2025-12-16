import './globals.css'

export const metadata = {
  title: 'NFC Next App',
  description: 'Minimal Next.js app that reads and writes NFC cards using Web NFC'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>{children}</main>
      </body>
    </html>
  )
}
