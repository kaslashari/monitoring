import './globals.css';
import { ReactNode } from 'react';
import { ThemeProvider } from '../components/theme-provider';
import { LanguageProvider } from '../components/language-provider';
import { QueryProvider } from '../components/query-provider';
import { Inter } from 'next/font/google';
import { Header } from '../components/header';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'AI Agent Monitoring',
  description: 'Dashboard for monitoring AI agent performance'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-background text-foreground`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <QueryProvider>
            <LanguageProvider>
              <Header />
              <main className="p-6">{children}</main>
            </LanguageProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
