
import { useState, useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { usePlayer } from "../context/PlayerContext";
import SpotlightBanner from "../components/discover/SpotlightBanner";
import TrackRow from "../components/discover/TrackRow";
import { Search, Disc3, Loader2, User, ChevronLeft, ChevronRight } from "lucide-react";


const ART_GRADIENTS = [
  "from-emerald-500/35 via-teal-900/50 to-zinc-900",
  "from-cyan-500/35 via-blue-950/50 to-zinc-900",
  "from-purple-500/35 via-indigo-950/50 to-zinc-900",
  "from-amber-500/30 via-orange-950/40 to-zinc-900",
  "from-rose-500/30 via-pink-950/40 to-zinc-900",
  "from-teal-500/35 via-emerald-950/50 to-zinc-900",
];

function getGradient(index) {
  return ART_GRADIENTS[index % ART_GRADIENTS.length];
}

export default function HomePage() {
  const { user } = useAuth();
  const [tracks, setTracks] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedArtist, setSelectedArtist] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer();

  useEffect(() => {
    async function fetchCatalog() {
      try {
        const [tracksRes, albumsRes] = await Promise.all([
          api.get("/track/get-all-tracks"),
          api.get("/track/get-all-albums"),
        ]);
        setTracks(tracksRes.data.tracks || []);
        setAlbums(albumsRes.data.albums || []);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load catalog. Please sign in again.");
      } finally {
        setLoading(false);
      }
    }
    fetchCatalog();
  }, []);

  const artistNames = useMemo(() => {
    const names = new Set();
    tracks.forEach((t) => {
      const name = t.artist?.name || t.artist?.username;
      if (name) names.add(name);
    });
    albums.forEach((a) => {
      const name = a.artist?.name || a.artist?.username;
      if (name) names.add(name);
    });
    return ["All", ...Array.from(names)];
  }, [tracks, albums]);

  const handleShufflePlay = () => {
    if (tracks.length === 0) return;
    const shuffled = [...tracks].sort(() => Math.random() - 0.5);
    playTrack(shuffled[0], shuffled);
  };

  const query = search.toLowerCase().trim();

  const filteredTracks = tracks.filter((t) => {
    const artistLabel = t.artist?.name || t.artist?.username || "";
    const matchesArtist = selectedArtist === "All" || artistLabel === selectedArtist;
    const matchesQuery =
      !query ||
      t.title?.toLowerCase().includes(query) ||
      artistLabel.toLowerCase().includes(query);
    return matchesArtist && matchesQuery;
  });

  const filteredAlbums = albums.filter((a) => {
    const artistLabel = a.artist?.name || a.artist?.username || "";
    const matchesArtist = selectedArtist === "All" || artistLabel === selectedArtist;
    const matchesQuery =
      !query ||
      a.title?.toLowerCase().includes(query) ||
      artistLabel.toLowerCase().includes(query);
    return matchesArtist && matchesQuery;
  });

  
  const albumsRowRef = useRef(null);

  const scrollAlbums = (direction) => {
    if (!albumsRowRef.current) return;
    const scrollAmount = direction === "left" ? -320 : 320;
    albumsRowRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };


  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-emerald-400">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }


  return (
    <div className="space-y-8">
      <SpotlightBanner
        user={user}
        featuredAlbum={albums[0]}
        featuredTrack={tracks[0]}
        tracks={tracks}
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onPlayTrack={playTrack}
        onTogglePlay={togglePlay}
        onShufflePlay={handleShufflePlay}
      />

      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {[
              { id: "all", label: "All" },
              { id: "albums", label: `Albums (${filteredAlbums.length})` },
              { id: "tracks", label: `Tracks (${filteredTracks.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${activeTab === tab.id
                  ? "bg-emerald-500 text-zinc-950"
                  : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tracks, albums, artists..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-zinc-900 border border-zinc-800 focus:border-emerald-500 focus:outline-none text-sm"
            />
          </div>
        </div>

        {artistNames.length > 2 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <span className="text-xs text-zinc-500 flex items-center gap-1 shrink-0 mr-1">
              <User className="w-3.5 h-3.5" /> Artists:
            </span>
            {artistNames.map((artist) => (
              <button
                key={artist}
                type="button"
                onClick={() => setSelectedArtist(artist)}
                className={`px-3 py-1 rounded-full text-xs transition shrink-0 cursor-pointer ${selectedArtist === artist
                  ? "bg-zinc-100 text-zinc-950 font-semibold"
                  : "bg-zinc-900/80 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
                  }`}
              >
                {artist}
              </button>
            ))}
          </div>
        )}
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
          {error}
        </div>
      )}

      {(activeTab === "all" || activeTab === "albums") && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold tracking-tight">Featured Albums</h2>

            <span className="sm:hidden text-xs text-zinc-500">Swipe →</span>

            {filteredAlbums.length > 0 && (
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollAlbums("left")}
                  aria-label="Scroll albums left"
                  className="p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollAlbums("right")}
                  aria-label="Scroll albums right"
                  className="p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {filteredAlbums.length === 0 ? (
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 text-center text-sm text-zinc-500">
              No albums match your current filter.
            </div>
          ) : (
            <div
              ref={albumsRowRef}
              className="flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-5 pb-2 no-scrollbar"
            >
              {filteredAlbums.map((album, idx) => (
                <Link
                  key={album._id}
                  to={`/albums/${album._id}`}
                  className="w-44 sm:w-56 shrink-0 snap-start group p-3.5 sm:p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800/90 hover:border-emerald-500/40 transition"
                >
                  <div
                    className={`aspect-square rounded-xl bg-gradient-to-br ${getGradient(
                      idx
                    )} flex flex-col justify-between p-3.5 sm:p-4 mb-3 group-hover:scale-[1.02] transition`}
                  >
                    <Disc3 className="w-8 h-8 sm:w-9 sm:h-9 text-white/80" />
                    <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-white/70 bg-zinc-950/50 backdrop-blur px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full self-start">
                      Album
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm sm:text-base text-zinc-100 truncate group-hover:text-emerald-400 transition">
                    {album.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 truncate">
                    {album.artist?.name || album.artist?.username || "Artist"}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}


      {(activeTab === "all" || activeTab === "tracks") && (
        <section>
          <h2 className="text-xl font-bold tracking-tight mb-4">Latest Tracks</h2>
          {filteredTracks.length === 0 ? (
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 text-center text-sm text-zinc-500">
              No tracks match your current filter.
            </div>
          ) : (
            <div className="space-y-2">
              {filteredTracks.map((track, idx) => {
                const isCurrent = currentTrack?._id === track._id;
                return (
                  <TrackRow
                    key={track._id}
                    track={track}
                    index={idx}
                    gradient={getGradient(idx + 2)}
                    isCurrent={isCurrent}
                    isPlaying={isPlaying}
                    onSelect={() => (isCurrent ? togglePlay() : playTrack(track, filteredTracks))}
                  />
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}


