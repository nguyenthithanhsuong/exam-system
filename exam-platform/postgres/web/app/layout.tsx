import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './tailwind.css';
export const metadata: Metadata = {title: 'Exam System | UHS · ĐHQG-HCM', icons: {icon:'/ui/assets/uhs-emblem.png'}};
export default function RootLayout({children}:{children:ReactNode}) {
 return <html lang="vi"><head><link href="/ui/design-system.css" rel="stylesheet"/><link href="/styles.css" rel="stylesheet"/></head><body>{children}</body></html>;
}
