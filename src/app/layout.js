import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import Preloader from '@/components/Preloader';
import DynamicIsland from '@/components/DynamicIsland';
import Navbar from '@/components/Navbar';
import SakuraPetals from '@/components/SakuraPetals';
import ClientProviders from '@/components/ClientProviders';

export const metadata = {
    title: {
        default: 'Amiruddin - Full-Stack Developer & CTO',
        template: '%s | Amiruddin Portfolio'
    },
    description: '15-year-old Full-Stack Developer, CTO at Cexistore. Building production apps with Next.js, Kubernetes, and Machine Learning.',
    keywords: ['Amiruddin', 'Full-Stack Developer', 'CTO', 'Next.js', 'Kubernetes', 'Machine Learning', 'E-commerce', 'Web Development'],
    authors: [{ name: 'Amiruddin' }],
    creator: 'Amiruddin',
    metadataBase: new URL('https://amiruddin.dev'),
    manifest: '/manifest.json',
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://amiruddin.dev',
        siteName: 'Amiruddin Portfolio',
        title: 'Amiruddin - Full-Stack Developer & CTO',
        description: '15-year-old Full-Stack Developer, CTO at Cexistore. Building production apps with Next.js, Kubernetes, and Machine Learning.',
        images: [
            {
                url: '/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'Amiruddin Portfolio'
            }
        ]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Amiruddin - Full-Stack Developer & CTO',
        description: '15-year-old Full-Stack Developer, CTO at Cexistore. Building production apps with Next.js, Kubernetes, and Machine Learning.',
        creator: '@amir1dev',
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
    themeColor: '#E84393',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <link rel="manifest" href="/manifest.json" />
                <meta name="theme-color" content="#E84393" />
                <link rel="apple-touch-icon" href="/icon-192.png" />
            </head>
            <body>
                <ClientProviders>
                    <Preloader />
                    <CustomCursor />
                    <SakuraPetals />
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

