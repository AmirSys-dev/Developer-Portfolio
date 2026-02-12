'use client';
import { ThemeProvider } from '@/context/ThemeProvider';
import ThemeToggle from '@/components/ThemeToggle';
import ScrollProgress from '@/components/ScrollProgress';
import ScrollToTop from '@/components/ScrollToTop';

export default function ClientProviders({ children }) {
    return (
        <ThemeProvider>
            <ScrollProgress />
            <ThemeToggle />
            <ScrollToTop />
            {children}
        </ThemeProvider>
    );
}
