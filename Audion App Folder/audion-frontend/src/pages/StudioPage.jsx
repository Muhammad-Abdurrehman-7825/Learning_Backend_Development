
import { useState, useEffect } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { UploadCloud, Disc3, CheckCircle2, Loader2, Music } from "lucide-react";

export default function StudioPage() {
    const { user } = useAuth();
    const [myTracks, setMyTracks] = useState([]);

    // Upload Track State
    const [trackTitle, setTrackTitle] = useState("");
    const [audioFile, setAudioFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [trackMsg, setTrackMsg] = useState({ type: "", text: "" });

    // Create Album State
    const [albumTitle, setAlbumTitle] = useState("");
    const [selectedTrackIds, setSelectedTrackIds] = useState([]);
    const [creatingAlbum, setCreatingAlbum] = useState(false);
    const [albumMsg, setAlbumMsg] = useState({ type: "", text: "" });

    const fetchTracks = async () => {
        try {
            const res = await api.get("/track/get-all-tracks");
            const all = res.data.tracks || [];
            const mine = all.filter(
                (t) => t.artist?._id === user?.id || t.artist === user?.id
            );
            setMyTracks(mine.length > 0 ? mine : all);
        } catch {
            // Handled silently on initial load
        }
    };

    useEffect(() => {
        fetchTracks();
    }, []);

    const handleUploadTrack = async (e) => {
        e.preventDefault();
        if (!audioFile) {
            setTrackMsg({ type: "error", text: "Please select an audio file first." });
            return;
        }

        setUploading(true);
        setTrackMsg({ type: "", text: "" });

        try {
            const formData = new FormData();
            formData.append("title", trackTitle);
            formData.append("track", audioFile);

            await api.post("/track/upload-track", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            setTrackTitle("");
            setAudioFile(null);
            e.target.reset();
            setTrackMsg({ type: "success", text: "Track uploaded to cloud successfully!" });
            fetchTracks();
        } catch (err) {
            setTrackMsg({
                type: "error",
                text: err.response?.data?.message || "Upload failed. Ensure you are logged in as an artist.",
            });
        } finally {
            setUploading(false);
        }
    };

    const toggleTrackSelection = (id) => {
        setSelectedTrackIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const handleCreateAlbum = async (e) => {
        e.preventDefault();
        if (selectedTrackIds.length === 0) {
            setAlbumMsg({ type: "error", text: "Select at least one track for your album." });
            return;
        }

        setCreatingAlbum(true);
        setAlbumMsg({ type: "", text: "" });

        try {
            await api.post("/track/create-album", {
                title: albumTitle,
                tracks: selectedTrackIds,
            });

            setAlbumTitle("");
            setSelectedTrackIds([]);
            setAlbumMsg({ type: "success", text: "Album published successfully!" });
        } catch (err) {
            setAlbumMsg({
                type: "error",
                text: err.response?.data?.message || "Failed to create album.",
            });
        } finally {
            setCreatingAlbum(false);
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Creator Studio</h1>
                <p className="text-sm text-zinc-400 mt-1">
                    Upload new tracks to ImageKit cloud storage and bundle them into albums
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Card 1: Upload Track */}
                <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/70 border border-zinc-800 space-y-5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                            <UploadCloud className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold">Upload New Track</h2>
                            <p className="text-xs text-zinc-400">MP3, WAV, or M4A audio files</p>
                        </div>
                    </div>

                    {trackMsg.text && (
                        <div
                            className={`p-3 rounded-xl text-xs border ${trackMsg.type === "success"
                                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                                : "bg-red-500/10 border-red-500/30 text-red-400"
                                }`}
                        >
                            {trackMsg.text}
                        </div>
                    )}

                    <form onSubmit={handleUploadTrack} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                                Track Title
                            </label>
                            <input
                                type="text"
                                required
                                value={trackTitle}
                                onChange={(e) => setTrackTitle(e.target.value)}
                                placeholder="e.g. Midnight Echoes"
                                className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-emerald-500 focus:outline-none text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                                Audio File
                            </label>
                            <input
                                type="file"
                                accept="audio/*"
                                required
                                onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
                                className="w-full text-sm text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-emerald-500/15 file:text-emerald-400 hover:file:bg-emerald-500/25 cursor-pointer"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={uploading}
                            className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-zinc-950 font-bold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
                        >
                            {uploading ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Uploading to Cloud...
                                </>
                            ) : (
                                "Publish Track"
                            )}
                        </button>
                    </form>
                </div>

                {/* Card 2: Create Album */}
                <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/70 border border-zinc-800 space-y-5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center">
                            <Disc3 className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold">Create Album</h2>
                            <p className="text-xs text-zinc-400">Select tracks to group into a release</p>
                        </div>
                    </div>

                    {albumMsg.text && (
                        <div
                            className={`p-3 rounded-xl text-xs border ${albumMsg.type === "success"
                                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                                : "bg-red-500/10 border-red-500/30 text-red-400"
                                }`}
                        >
                            {albumMsg.text}
                        </div>
                    )}

                    <form onSubmit={handleCreateAlbum} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                                Album Title
                            </label>
                            <input
                                type="text"
                                required
                                value={albumTitle}
                                onChange={(e) => setAlbumTitle(e.target.value)}
                                placeholder="e.g. Neon Horizons EP"
                                className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-emerald-500 focus:outline-none text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                                Select Tracks ({selectedTrackIds.length} selected)
                            </label>
                            <div className="max-h-48 overflow-y-auto space-y-1.5 p-2 rounded-xl bg-zinc-950 border border-zinc-800">
                                {myTracks.length === 0 ? (
                                    <p className="text-xs text-zinc-500 p-3 text-center">
                                        Upload at least one track first to create an album.
                                    </p>
                                ) : (
                                    myTracks.map((track) => {
                                        const checked = selectedTrackIds.includes(track._id);
                                        return (
                                            <div
                                                key={track._id}
                                                onClick={() => toggleTrackSelection(track._id)}
                                                className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs cursor-pointer transition ${checked
                                                    ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                                                    : "hover:bg-zinc-900 text-zinc-300"
                                                    }`}
                                            >
                                                <div className="flex items-center gap-2 truncate">
                                                    <Music className="w-3.5 h-3.5 shrink-0" />
                                                    <span className="truncate">{track.title}</span>
                                                </div>
                                                {checked && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={creatingAlbum}
                            className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-zinc-950 font-bold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
                        >
                            {creatingAlbum ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Publishing Album...
                                </>
                            ) : (
                                "Publish Album"
                            )}
                        </button>
                    </form>

                </div>
            </div>
        </div>

    );

}



