'use client';
import React, { useRef } from 'react';
import { Home, Search, Library, PlusSquare, Heart, Upload } from 'lucide-react';
import { useAudioContext } from '@/context/AudioContext';
import styles from './Sidebar.module.css';

export default function Sidebar() {
    const { playTrack } = useAudioContext();
    const fileInputRef = useRef(null);

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            const objectUrl = URL.createObjectURL(file);
            playTrack(objectUrl, {
                title: file.name.replace(/\.[^/.]+$/, ""),
                artist: 'Local File',
            });
        }
    };

    return (
        <div className={styles.sidebar}>
            <div className={styles.logo}>
                <span className={styles.logoText}>Spotify Clone v1</span>
            </div>

            <nav className={styles.nav}>
                <a href="/" className={`${styles.navItem} ${styles.active}`}>
                    <Home size={24} />
                    <span>Home</span>
                </a>
                <a href="/search" className={styles.navItem}>
                    <Search size={24} />
                    <span>Search</span>
                </a>
                <a href="#" className={styles.navItem}>
                    <Library size={24} />
                    <span>Your Library</span>
                </a>
            </nav>

            <div className={styles.librarySection}>
                <div className={styles.actionItem} onClick={() => fileInputRef.current.click()}>
                    <Upload size={24} />
                    <span>Open Local File</span>
                    <input
                        type="file"
                        accept="audio/*"
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                        onChange={handleFileSelect}
                    />
                </div>
                <div className={styles.actionItem}>
                    <PlusSquare size={24} />
                    <span>Create Playlist</span>
                </div>
                <div className={styles.actionItem}>
                    <Heart size={24} />
                    <span>Liked Songs</span>
                </div>
            </div>

            <div className={styles.divider}></div>

            <div className={styles.playlistList}>
                <p className={styles.playlistItem}>My Playlist #1</p>
                <p className={styles.playlistItem}>Driving Songs</p>
                <p className={styles.playlistItem}>Chill Vibes</p>
                {/* Add more mock playlists */}
            </div>
        </div>
    );
}
