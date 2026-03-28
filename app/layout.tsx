import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css'; // Global styles
import { ThemeProvider } from '@/components/ThemeProvider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://prajwalpokhrel.dev'),
  title: 'Prajwal Pokhrel | MERN Stack Developer',
  description:
    'Premium portfolio of Prajwal Pokhrel, a MERN Stack Developer focused on performant web applications, scalable backend systems, and polished product experiences.',
  keywords: [
    'Prajwal Pokhrel',
    'MERN Stack Developer',
    'Web App Developer',
    'Next.js Portfolio',
    'React Developer Nepal',
  ],
  openGraph: {
    title: 'Prajwal Pokhrel | MERN Stack Developer',
    description:
      'Modern developer portfolio featuring full-stack projects, skills, experience, and contact details.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Prajwal Pokhrel Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prajwal Pokhrel | MERN Stack Developer',
    description:
      'Portfolio showcasing production-ready web apps, backend architecture, and developer craft.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
