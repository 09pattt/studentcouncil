import type { Metadata } from 'next';
import NavigationTab from '@/components/NavagationTab/NavigationTab';
import localFont from 'next/font/local';
import './globals.css';

const primaryFont = localFont({
  src: [
    {
      path: './assets/fonts/DBHeavent.ttf',
      weight: '400',
    },
    {
      path: './assets/fonts/DBHeaventBold.ttf',
      weight: '700',
    },
  ],
  variable: '--font-dbheavent',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Student Council 2027',
  description: 'Learn more about our vision.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="th" className={`${primaryFont.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <NavigationTab />
        {children}
      </body>
    </html>
  );
}
