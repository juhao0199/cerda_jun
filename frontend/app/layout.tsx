import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { connection } from 'next/server';
import type { ReactNode } from 'react';
import { publicOnly } from '@/lib/deployment';
import './globals.css';
import './public-motion.css';
export const metadata: Metadata = {
  title: 'Cedar & Cursor — Digital Technology Studio',
  description: 'Websites, software and AI tools that make businesses work better.',
  icons: { icon: '/logo.svg' },
  openGraph: { title: 'Cedar & Cursor', description: 'Rooted in craft. Built for tomorrow.', type: 'website' },
};
export default async function RootLayout({children}: {children: ReactNode}) {
  await connection();
  const chatNonce = publicOnly ? (await headers()).get('x-nonce') : null;
  return (
    <html lang="en">
      <body>
        {children}
        {chatNonce && (
          <script
            async
            nonce={chatNonce}
            src="https://webchat.instantly.ai/widget/loader.js"
            data-widget-id="wc_2VtTwT8Konxl1iiv0mgjHW"
            itemProp=""
          />
        )}
      </body>
    </html>
  );
}
