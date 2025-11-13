// This wraps EVERY page in your app
export default function RootLayout({
  children,  // This will be your page content
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}