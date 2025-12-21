'use client';
import React from 'react';
import { PlayCircle, PauseCircle, SkipBack, SkipForward, Repeat, Shuffle, Volume2, Mic2, ListMusic, MonitorSpeaker } from 'lucide-react';
import { useAudioContext } from '@/context/AudioContext';
import styles from './PlayerBar.module.css';

export default function PlayerBar() {
    const { playing, currentTime, duration, currentTrack, togglePlay, seek, changeVolume, volume } = useAudioContext();

    const formatTime = (time) => {
        if (!time) return '0:00';
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    const handleSeek = (e) => {
        seek(Number(e.target.value));
    };

    const handleVolume = (e) => {
        changeVolume(Number(e.target.value));
    };

    return (
        <div className={styles.playerBar}>
            <div className={styles.nowPlaying}>
                <div className={styles.albumArt} style={{ backgroundColor: currentTrack ? '#1db954' : '#333' }}></div>
                <div className={styles.trackInfo}>
                    <div className={styles.trackName}>{currentTrack?.title || 'No Track Selected'}</div>
                    <div className={styles.artistName}>{currentTrack?.artist || 'Select a file to play'}</div>
                </div>
            </div>

            <div className={styles.controls}>
                <div className={styles.controlButtons}>
                    <button className={styles.controlButton}><Shuffle size={16} /></button>
                    <button className={styles.controlButton}><SkipBack size={20} /></button>
                    <button className={`${styles.controlButton} ${styles.playButton}`} onClick={togglePlay}>
                        {playing ? <PauseCircle size={40} fill="white" /> : <PlayCircle size={40} fill="white" />}
                    </button>
                    <button className={styles.controlButton}><SkipForward size={20} /></button>
                    <button className={styles.controlButton}><Repeat size={16} /></button>
                </div>
                <div className={styles.playbackBar}>
                    <span className={styles.time}>{formatTime(currentTime)}</span>
                    <div className={styles.progressBar}>
                        <input
                            type="range"
                            min="0"
                            max={duration || 100}
                            value={currentTime}
                            onChange={handleSeek}
                            className={styles.rangeInput}
                        />
                    </div>
                    <span className={styles.time}>{formatTime(duration)}</span>
                </div>
            </div>

            <div className={styles.volumeControls}>
                <button className={styles.controlButton}><Mic2 size={16} /></button>
                <button className={styles.controlButton}><ListMusic size={16} /></button>
                <button className={styles.controlButton}><MonitorSpeaker size={16} /></button>
                <div className={styles.volumeBar}>
                    <Volume2 size={16} />
                    <div className={styles.progressBar}>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={volume}
                            onChange={handleVolume}
                            className={styles.rangeInput}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
