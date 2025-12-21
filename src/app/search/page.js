'use client';
import React, { useState } from 'react';
import { Search, Play } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import PlayerBar from '@/components/PlayerBar';
import { useAudioContext } from '@/context/AudioContext';
import styles from './page.module.css';

const INSTANCES = [
    'https://vid.puffyan.us',
    'https://inv.tux.pizza',
    'https://invidious.projectsegfau.lt',
    'https://invidious.fdn.fr',
    'https://yt.artemislena.eu'
];

export default function SearchPage() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { playTrack } = useAudioContext();

    const fetchWithFallback = async (searchQuery) => {
        for (const instance of INSTANCES) {
            try {
                console.log(`Trying instance: ${instance}`);
                const targetUrl = `${instance}/api/v1/search?q=${encodeURIComponent(searchQuery)}&type=video`;
                // Use allorigins.win as alternative proxy
                const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`;

                const res = await fetch(proxyUrl);
                if (res.ok) {
                    return await res.json();
                }
            } catch (e) {
                console.warn(`Failed to fetch from ${instance}:`, e.message);
            }
        }
        throw new Error('All instances failed');
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        setError(null);
        try {
            const data = await fetchWithFallback(query);

            const videos = data.map(v => ({
                id: v.videoId,
                title: v.title,
                artist: v.author,
                thumbnail: v.videoThumbnails?.[0]?.url || `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`,
                duration: v.lengthSeconds,
            }));

            setResults(videos);
        } catch (err) {
            console.error(err);
            setError('Failed to load results. Please try again later.');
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
                        {error && <p style={{ color: 'red' }}>{error}</p>}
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
