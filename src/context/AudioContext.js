'use client';
import React, { createContext, useContext, useState, useRef } from 'react';
import ReactPlayer from 'react-player';

const AudioContext = createContext();

export function AudioProvider({ children }) {
    const [playing, setPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [currentTrack, setCurrentTrack] = useState(null);
    const playerRef = useRef(null);

    const playTrack = (src, trackInfo) => {
        setCurrentTrack({ ...trackInfo, src });
        setPlaying(true);
    };

    const togglePlay = () => {
        setPlaying(!playing);
    };

    const seek = (time) => {
        if (playerRef.current) {
            playerRef.current.seekTo(time);
            setCurrentTime(time);
        }
    };

    const changeVolume = (vol) => {
        setVolume(vol);
    };

    const handleProgress = (state) => {
        setCurrentTime(state.playedSeconds);
    };

    const handleDuration = (d) => {
        setDuration(d);
    };

    const handleEnded = () => {
        setPlaying(false);
    };

    return (
        <AudioContext.Provider value={{
            playing,
            currentTime,
            duration,
            volume,
            currentTrack,
            playTrack,
            togglePlay,
            seek,
            changeVolume
        }}>
            {children}
            {currentTrack && (
                <div style={{ display: 'none' }}>
                    <ReactPlayer
                        ref={playerRef}
                        url={currentTrack.src}
                        playing={playing}
                        volume={volume}
                        onProgress={handleProgress}
                        onDuration={handleDuration}
                        onEnded={handleEnded}
                        width="0"
                        height="0"
                        config={{
                            youtube: {
                                playerVars: { showinfo: 0, controls: 0 }
                            }
                        }}
                    />
                </div>
            )}
        </AudioContext.Provider>
    );
}

export function useAudioContext() {
    return useContext(AudioContext);
}
