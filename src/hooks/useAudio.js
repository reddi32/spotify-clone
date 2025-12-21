import { useState, useEffect, useRef } from 'react';

export default function useAudio() {
    const [audio, setAudio] = useState(null);
    const [playing, setPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [currentTrack, setCurrentTrack] = useState(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const audioObj = new Audio();
            setAudio(audioObj);

            const handleTimeUpdate = () => setCurrentTime(audioObj.currentTime);
            const handleLoadedMetadata = () => setDuration(audioObj.duration);
            const handleEnded = () => setPlaying(false);

            audioObj.addEventListener('timeupdate', handleTimeUpdate);
            audioObj.addEventListener('loadedmetadata', handleLoadedMetadata);
            audioObj.addEventListener('ended', handleEnded);

            return () => {
                audioObj.removeEventListener('timeupdate', handleTimeUpdate);
                audioObj.removeEventListener('loadedmetadata', handleLoadedMetadata);
                audioObj.removeEventListener('ended', handleEnded);
            };
        }
    }, []);

    const playTrack = (src, trackInfo) => {
        if (audio) {
            audio.src = src;
            audio.play();
            setPlaying(true);
            setCurrentTrack(trackInfo);
        }
    };

    const togglePlay = () => {
        if (audio) {
            if (playing) {
                audio.pause();
            } else {
                audio.play();
            }
            setPlaying(!playing);
        }
    };

    const seek = (time) => {
        if (audio) {
            audio.currentTime = time;
            setCurrentTime(time);
        }
    };

    const changeVolume = (vol) => {
        if (audio) {
            audio.volume = vol;
            setVolume(vol);
        }
    };

    return {
        playing,
        currentTime,
        duration,
        volume,
        currentTrack,
        playTrack,
        togglePlay,
        seek,
        changeVolume,
    };
}
