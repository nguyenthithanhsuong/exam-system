import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Exam System Prototype', description: 'Computer-based exam management demo' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="vi"><body>{children}</body></html>; }
