import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
    title: 'AURUM — Forged in Precision',
    description: 'Luxury chronograph performance. Engineered for perfection.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    )
}
