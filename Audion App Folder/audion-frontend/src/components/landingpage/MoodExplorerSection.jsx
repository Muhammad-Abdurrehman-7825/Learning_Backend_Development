
import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Disc3, Music, Lock } from "lucide-react";

const MOODS = ["All", "Late Night", "Deep Focus", "High Energy", "Chill"];

const SHOWCASE_ALBUMS = [
  {
    id: "alb-1",
    title: "After Hours in Tokyo",
    artist: "Kairo Synth",
    mood: "Late Night",
    gradient: "from-emerald-500/30 via-teal-900/40 to-zinc-900",
    tracks: ["Midnight Frequencies", "Neon Rain", "Subway Echoes"],
  },
  {
    id: "alb-2",
    title: "Neural Flow State",
    artist: "Aria Solis",
    mood: "Deep Focus",
    gradient: "from-cyan-500/30 via-blue-950/50 to-zinc-900",
    tracks: ["Delta Waves", "Glass Architecture", "Quiet Momentum"],
  },
  {
    id: "alb-3",
    title: "Overdrive Protocol",
    artist: "Echo Collective",
    mood: "High Energy",
    gradient: "from-purple-500/30 via-fuchsia-950/40 to-zinc-900",
    tracks: ["Neon Drift", "Velocity", "Pulse Ignition"],
  },
  {
    id: "alb-4",
    title: "Coastal Mist",
    artist: "Nora Vance",
    mood: "Chill",
    gradient: "from-amber-500/25 via-orange-950/30 to-zinc-900",
    tracks: ["Velvet Horizon", "Sunday Tape", "Golden Tide"],
  },
  {
    id: "alb-5",
    title: "Obsidian Skyline",
    artist: "Vektor",
    mood: "Late Night",
    gradient: "from-teal-500/30 via-emerald-950/40 to-zinc-900",
    tracks: ["2:00 AM", "Chrome Reflections", "Shadowline"],
  },
  {
    id: "alb-6",
    title: "Analog Study",
    artist: "Milo Tape",
    mood: "Deep Focus",
    gradient: "from-indigo-500/30 via-slate-900/50 to-zinc-900",
    tracks: ["Paper & Ink", "Warm Vinyl", "Steady Clock"],
  },
];

export default function MoodExplorerSection({ user }) {
  const [selectedMood, setSelectedMood] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedAlbumId, setExpandedAlbumId] = useState("alb-1");

  const filteredAlbums = SHOWCASE_ALBUMS.filter((album) => {
    const matchesMood = selectedMood === "All" || album.mood === selectedMood;
    const query = searchQuery.toLowerCase().trim();
    if (!query) return matchesMood;

    const matchesTitle = album.title.toLowerCase().includes(query);
    const matchesArtist = album.artist.toLowerCase().includes(query);
    const matchesTrack = album.tracks.some((t) => t.toLowerCase().includes(query));
    return matchesMood && (matchesTitle || matchesArtist || matchesTrack);
  });

  return (
    <section id="discover" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-t border-zinc-900">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs uppercase tracking-widest text-emerald-400 font-semibold mb-2">
            Interactive Album Discovery
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Explore Albums by Mood</h2>
          <p className="text-zinc-400 mt-2 text-sm max-w-xl">
            Filter curated releases by vibe or search across albums, artists, and tracklists in real time. Click any album card to inspect its tracks.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search album, artist, or track..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-zinc-900 border border-zinc-800 focus:border-emerald-500 focus:outline-none text-sm text-zinc-100 placeholder:text-zinc-500"
          />
        </div>
      </div>

      <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-2 mb-8">
        {MOODS.map((mood) => {
          const isSelected = selectedMood === mood;
          return (
            <button
              key={mood}
              type="button"
              onClick={() => setSelectedMood(mood)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${isSelected
                  ? "bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20"
                  : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-700 hover:text-zinc-200"
                }`}
            >
              {mood}
            </button>
          );
        })}
      </div>


      {filteredAlbums.length === 0 ? (
        <div className="text-center py-14 rounded-2xl bg-zinc-900/50 border border-zinc-800">
          <p className="text-zinc-400 text-sm">No albums matched your search or mood filter.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedMood("All");
              setSearchQuery("");
            }}
            className="mt-3 text-xs text-emerald-400 hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAlbums.map((album) => {
            const isExpanded = expandedAlbumId === album.id;
            return (
              <div
                key={album.id}
                onClick={() => setExpandedAlbumId(isExpanded ? null : album.id)}
                className={`rounded-2xl border transition cursor-pointer overflow-hidden ${isExpanded
                    ? "bg-zinc-900 border-emerald-500/50 shadow-xl shadow-emerald-500/5"
                    : "bg-zinc-900/60 border-zinc-800/90 hover:border-zinc-700"
                  }`}
              >
                <div className={`h-32 bg-gradient-to-br ${album.gradient} p-5 flex flex-col justify-between`}>
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full bg-zinc-950/70 backdrop-blur text-[11px] font-medium text-zinc-200">
                      {album.mood}
                    </span>
                    <Disc3 className="w-5 h-5 text-white/70" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white leading-tight">{album.title}</h3>
                    <p className="text-xs text-zinc-300 mt-0.5">by {album.artist}</p>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-3">
                    <span>{album.tracks.length} Tracks</span>
                    <span className="text-emerald-400 font-medium">
                      {isExpanded ? "Hide tracklist" : "Inspect tracks"}
                    </span>
                  </div>

                  {isExpanded && (
                    <div className="space-y-2 pt-2 border-t border-zinc-800/80">
                      {album.tracks.map((trackName, i) => (
                        <div
                          key={trackName}
                          className="flex items-center justify-between text-xs py-1.5 px-2.5 rounded-lg bg-zinc-950/70 text-zinc-300"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-zinc-500 font-mono">0{i + 1}</span>
                            <span>{trackName}</span>
                          </div>
                          <Music className="w-3.5 h-3.5 text-zinc-600" />
                        </div>
                      ))}

                      <Link
                        to={user ? "/home" : "/register"}
                        onClick={(e) => e.stopPropagation()}
                        className="mt-3 w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 text-xs font-semibold transition"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        {user ? "Open in Web Player" : "Sign up free to stream album"}
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}


