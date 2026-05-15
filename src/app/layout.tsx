import AppProviders from '@/components/providers/appProviders'

import './globals.css'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html suppressHydrationWarning className={`h-full antialiased`}>
      <body className='flex min-h-full flex-col'>
        <AppProviders>{children} </AppProviders>
      </body>
    </html>
  )
}
