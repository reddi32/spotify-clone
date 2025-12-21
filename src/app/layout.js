import './globals.css';
import { AudioProvider } from '@/context/AudioContext';

export const metadata = {
    title: 'Spotify Clone',
    description: 'Ad-free Spotify Clone PWA',
    manifest: '/manifest.json',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <meta name="theme-color" content="#000000" />
                <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
            </head>
            <body>
                <AudioProvider>
                    {children}
                </AudioProvider>
            </body>
        </html>
    );
}
