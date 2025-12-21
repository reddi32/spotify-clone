'use client';
import React, { useState } from 'react';
import { Search, Play } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import PlayerBar from '@/components/PlayerBar';
import { useAudioContext } from '@/context/AudioContext';
import styles from './page.module.css';

export default function SearchPage() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const { playTrack } = useAudioContext();

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        try {
            const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
            const data = await res.json();
            if (data.videos) {
                setResults(data.videos);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const playVideo = (video) => {
        playTrack(`https://www.youtube.com/watch?v=${video.id}`, {
            title: video.title,
            artist: video.artist,
            thumbnail: video.thumbnail,
        });
    };

    return (
        <main className={styles.main}>
            <div className={styles.container}>
                <Sidebar />
                <div className={styles.content}>
                    <div className={styles.searchHeader}>
                        <form onSubmit={handleSearch} className={styles.searchForm}>
                            <Search className={styles.searchIcon} size={20} />
                            <input
                                type="text"
                                placeholder="What do you want to listen to?"
                                className={styles.searchInput}
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                        </form>
                    </div>

                    <div className={styles.resultsGrid}>
                        {loading && <p>Searching...</p>}
                        {results.map((video) => (
                            <div key={video.id} className={styles.resultCard} onClick={() => playVideo(video)}>
                                <div className={styles.thumbnailWrapper}>
                                    <img src={video.thumbnail} alt={video.title} className={styles.thumbnail} />
                                    <div className={styles.playOverlay}>
                                        <Play fill="black" size={24} />
                                    </div>
                                </div>
                                <div className={styles.videoInfo}>
                                    <h3 className={styles.videoTitle}>{video.title}</h3>
                                    <p className={styles.videoArtist}>{video.artist}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <PlayerBar />
        </main>
    );
}
