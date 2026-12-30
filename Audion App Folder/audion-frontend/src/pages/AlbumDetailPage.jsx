
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios";
import { usePlayer } from "../context/PlayerContext";
import { Disc3, Play, Pause, ArrowLeft, Loader2, Music } from "lucide-react";

export default function AlbumDetailPage() {
    const { albumId } = useParams();
    const [album, setAlbum] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer();

    useEffect(() => {
        async function fetchAlbum() {
            try {
                const res = await api.get(`/track/get-album/${albumId}`);
                setAlbum(res.data.album);
            } catch (err) {
                setError(err.response?.data?.message || "Failed to load album");
            } finally {
                setLoading(false);
            }
        }
        fetchAlbum();
    }, [albumId]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64 text-emerald-400">
                <Loader2 className="w-8 h-8 animate-spin" />
            </div>
        );
    }

    if (error || !album) {
        return (
            <div className="p-6 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                {error || "Album not found."}
            </div>
        );
    }

    const tracks = album.tracks || [];
    const isAlbumPlaying = isPlaying && tracks.some((t) => t._id === currentTrack?._id);

    const handlePlayAlbum = () => {
        if (tracks.length === 0) return;
        if (isAlbumPlaying) {
            togglePlay();
        } else {
            playTrack(tracks[0], tracks);
        }
    };

    return (
        <div className="space-y-8">
            <Link
                to="/home"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition"
            >
                <ArrowLeft className="w-4 h-4" />
                Back to Discover
            </Link>

            {/* Album Hero Banner */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-500/20 via-zinc-900 to-zinc-950 border border-zinc-800">
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 shadow-2xl shrink-0">
                    <Disc3 className="w-20 h-20" />
                </div>

                <div className="space-y-3 flex-1">
                    <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
                        Album
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                        {album.title}
                    </h1>
                    <p className="text-sm text-zinc-300">
                        By <span className="font-semibold text-white">{album.artist?.name || album.artist?.username}</span> • {tracks.length} {tracks.length === 1 ? "track" : "tracks"}
                    </p>

                    {tracks.length > 0 && (
                        <div className="pt-2">
                            <button
                                type="button"
                                onClick={handlePlayAlbum}
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm transition cursor-pointer shadow-lg shadow-emerald-500/20"
                            >
                                {isAlbumPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                                {isAlbumPlaying ? "Pause Album" : "Play Album"}
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Tracklist */}
            <div className="space-y-2">
                {tracks.length === 0 ? (
                    <p className="text-sm text-zinc-500 py-6">This album has no tracks yet.</p>
                ) : (
                    tracks.map((track, idx) => {
                        const isCurrent = currentTrack?._id === track._id;
                        return (
                            <div
                                key={track._id}
                                onClick={() => (isCurrent ? togglePlay() : playTrack(track, tracks))}
                                className={`flex items-center justify-between px-4 py-3.5 rounded-xl border transition cursor-pointer ${isCurrent
                                        ? "bg-emerald-500/15 border-emerald-500/40"
                                        : "bg-zinc-900/60 border-zinc-800/80 hover:bg-zinc-900"
                                    }`}
                            >
                                <div className="flex items-center gap-4 min-w-0">
                                    <span className="w-6 text-center text-xs font-mono text-zinc-500">
                                        {isCurrent && isPlaying ? (
                                            <Music className="w-4 h-4 text-emerald-400 mx-auto animate-pulse" />
                                        ) : (
                                            idx + 1
                                        )}
                                    </span>
                                    <div className="truncate">
                                        <p className={`text-sm font-semibold truncate ${isCurrent ? "text-emerald-400" : "text-white"}`}>
                                            {track.title}
                                        </p>
                                        <p className="text-xs text-zinc-400 truncate">
                                            {album.artist?.name || album.artist?.username}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-emerald-500 hover:text-zinc-950 flex items-center justify-center transition cursor-pointer"
                                >
                                    {isCurrent && isPlaying ? (
                                        <Pause className="w-3.5 h-3.5 fill-current" />
                                    ) : (
                                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                                    )}
                                </button>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}



