import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import Preloader from '@/components/Preloader';
import DynamicIsland from '@/components/DynamicIsland';
import Navbar from '@/components/Navbar';
import ClientProviders from '@/components/ClientProviders';

export const metadata = {
    title: {
        default: 'Mr.Arsyad - Elite Programmer & Student',
        template: '%s | Mr.Arsyad Portfolio'
    },
    description: 'Muhammad Amiruddin (Mr.Arsyad), an elite Programmer from Segamat, Student at SMK Paduka Tuan Segamat. Skills rivaling corporate Google, creating top-tier projects.',
    keywords: ['Muhammad Amiruddin', 'Mr.Arsyad', 'Programmer', 'Segamat', 'SMK Paduka Tuan Segamat', 'Software Engineer', 'Web Development'],
    authors: [{ name: 'Muhammad Amiruddin (Mr.Arsyad)' }],
    creator: 'Mr.Arsyad',
    metadataBase: new URL('https://arsyad.dev'),
    manifest: '/manifest.json',
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://arsyad.dev',
        siteName: 'Mr.Arsyad Portfolio',
        title: 'Mr.Arsyad - Elite Programmer & Student',
        description: 'Muhammad Amiruddin (Mr.Arsyad), an elite Programmer from Segamat, Student at SMK Paduka Tuan Segamat. Skills rivaling corporate Google.',
        images: [
            {
                url: '/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'Mr.Arsyad Portfolio'
            }
        ]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Mr.Arsyad - Elite Programmer & Student',
        description: 'Muhammad Amiruddin (Mr.Arsyad), an elite Programmer from Segamat, Student at SMK Paduka Tuan Segamat.',
        creator: '@mrarsyad',
        images: ['/og-image.jpg']
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1
        }
    }
};

export const viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    themeColor: '#006994',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <link rel="manifest" href="/manifest.json" />
                <meta name="theme-color" content="#006994" />
                <link rel="apple-touch-icon" href="/icon-192.png" />
            </head>
            <body>
                <ClientProviders>
                    <Preloader />
                    <CustomCursor />
                    <DynamicIsland />
                    <Navbar />
                    <SmoothScroll>
                        {children}
                    </SmoothScroll>
                </ClientProviders>
            </body>
        </html>
    );
}

