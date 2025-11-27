import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { QueryProvider } from './lib/QueryProvider';

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });
const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

export const metadata = {
  title: 'AVM Trading',
  description: 'AVM Trading',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <QueryProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <div className="flex min-h-screen w-full bg-gray-50 sm:bg-gray-100 md:bg-white lg:bg-slate-50">
            {/* Main content area */}
            <div className="flex flex-col flex-1">
              <main className="bg-gray-50 min-h-[calc(100vh-64px)]">
                {children}
              </main>
            </div>
          </div>
        </body>
      </html>
    </QueryProvider>
  );
}
