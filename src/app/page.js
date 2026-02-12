import styles from './page.module.css';
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import Stats from '@/components/Stats';
import FinancialStatus from '@/components/FinancialStatus';
import Footer from '@/components/Footer';

export default function Home() {
    return (
        <main className={styles.main}>
            <Hero />
            <Marquee />
            <Stats />
            <FinancialStatus />
            <Gallery />
            <Socials />
            <Footer />
        </main>
    );
}
