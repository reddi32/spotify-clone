import Sidebar from '@/components/Sidebar';
import PlayerBar from '@/components/PlayerBar';
import MainContent from '@/components/MainContent';
import styles from './page.module.css';

export default function Home() {
    return (
        <main className={styles.main}>
            <div className={styles.container}>
                <Sidebar />
                <MainContent />
            </div>
            <PlayerBar />
        </main>
    );
}
