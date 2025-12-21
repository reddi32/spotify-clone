'use client';
import React from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import styles from './MainContent.module.css';

export default function MainContent() {
    return (
        <div className={styles.mainContent}>
            <header className={styles.header}>
                <div className={styles.navigation}>
                    <button className={styles.navButton}><ChevronLeft size={24} /></button>
                    <button className={styles.navButton}><ChevronRight size={24} /></button>
                </div>
                <div className={styles.userMenu}>
                    <button className={styles.upgradeButton}>Explore Premium</button>
                    <div className={styles.avatar}>M</div>
                </div>
            </header>

            <div className={styles.content}>
                <h2 className={styles.sectionTitle}>Good afternoon</h2>
                <div className={styles.grid}>
                    {/* Mock Recent Items */}
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className={styles.recentItem}>
                            <div className={styles.recentImage}></div>
                            <span className={styles.recentText}>Liked Songs</span>
                            <button className={styles.playButton}><Play size={20} fill="black" /></button>
                        </div>
                    ))}
                </div>

                <h2 className={styles.sectionTitle}>Made for You</h2>
                <div className={styles.cardGrid}>
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className={styles.card}>
                            <div className={styles.cardImage}></div>
                            <h3 className={styles.cardTitle}>Daily Mix {i}</h3>
                            <p className={styles.cardDesc}>Artist A, Artist B, Artist C...</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
