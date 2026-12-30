
import { createContext, useContext, useRef, useState, useEffect } from "react";

const PlayerContext = createContext();

export function PlayerProvider({ children }) {
    const audioRef = useRef(new Audio());
    const [queue, setQueue] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(-1);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(0.8);

    const currentTrack = currentIndex >= 0 ? queue[currentIndex] : null;

    useEffect(() => {
        const audio = audioRef.current;
        audio.volume = volume;

        const onTimeUpdate = () => setCurrentTime(audio.currentTime);
        const onLoadedMetadata = () => setDuration(audio.duration || 0);
        const onEnded = () => playNext();

        audio.addEventListener("timeupdate", onTimeUpdate);
        audio.addEventListener("loadedmetadata", onLoadedMetadata);
        audio.addEventListener("ended", onEnded);

        return () => {
            audio.removeEventListener("timeupdate", onTimeUpdate);
            audio.removeEventListener("loadedmetadata", onLoadedMetadata);
            audio.removeEventListener("ended", onEnded);
        };
    });

    useEffect(() => {
        const audio = audioRef.current;
        if (!currentTrack?.uri) return;

        if (audio.src !== currentTrack.uri) {
            audio.src = currentTrack.uri;
            audio.load();
        }

        if (isPlaying) {
            audio.play().catch(() => setIsPlaying(false));
        } else {
            audio.pause();
        }
    }, [currentTrack, isPlaying]);

    const playTrack = (track, trackList = [track]) => {
        const index = trackList.findIndex((t) => t._id === track._id);
        setQueue(trackList);
        setCurrentIndex(index >= 0 ? index : 0);
        setIsPlaying(true);
    };

    const togglePlay = () => {
        if (!currentTrack) return;
        setIsPlaying((prev) => !prev);
    };

    const playNext = () => {
        if (queue.length === 0) return;
        setCurrentIndex((prev) => (prev + 1) % queue.length);
        setIsPlaying(true);
    };

    const playPrev = () => {
        if (queue.length === 0) return;
        setCurrentIndex((prev) => (prev - 1 + queue.length) % queue.length);
        setIsPlaying(true);
    };

    const seek = (time) => {
        audioRef.current.currentTime = time;
        setCurrentTime(time);
    };

    const changeVolume = (val) => {
        audioRef.current.volume = val;
        setVolume(val);
    };

    return (
        <PlayerContext.Provider
            value={{
                currentTrack,
                isPlaying,
                currentTime,
                duration,
                volume,
                playTrack,
                togglePlay,
                playNext,
                playPrev,
                seek,
                changeVolume,
            }}
        >
            {children}
        </PlayerContext.Provider>
    );
}

export const usePlayer = () => useContext(PlayerContext);


