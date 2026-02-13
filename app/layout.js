export const metadata = {
  title: 'Our Valentine Love Story ❤️',
  description: 'Made with endless love',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'sans-serif' }}>
        {children}
      </body>
    </html>
  )
}