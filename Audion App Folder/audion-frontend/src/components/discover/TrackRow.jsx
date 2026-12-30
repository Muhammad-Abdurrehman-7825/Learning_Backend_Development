
import { Play, Pause } from "lucide-react";

function LiveEqualizer() {
  return (
    <div className="flex items-end gap-0.5 h-3.5 w-4 justify-center">
      <span className="w-0.5 bg-emerald-400 rounded-full animate-pulse h-3" />
      <span className="w-0.5 bg-emerald-400 rounded-full animate-bounce h-3.5" />
      <span className="w-0.5 bg-emerald-400 rounded-full animate-pulse h-2" />
    </div>
  );
}

export default function TrackRow({ track, index, gradient, isCurrent, isPlaying, onSelect }) {
  const artistName = track.artist?.name || track.artist?.username || "Artist";

  return (
    <div
      onClick={onSelect}
      className={`group flex items-center justify-between px-4 py-3 rounded-2xl border transition cursor-pointer ${
        isCurrent
          ? "bg-emerald-500/15 border-emerald-500/40"
          : "bg-zinc-900/60 border-zinc-800/80 hover:bg-zinc-900"
      }`}
    >
      <div className="flex items-center gap-4 min-w-0">
        <div
          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0`}
        >
          <span className="w-8 h-8 rounded-full bg-zinc-950/75 text-emerald-400 flex items-center justify-center group-hover:scale-105 transition">
            {isCurrent && isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </span>
        </div>

        <div className="truncate">
          <div className="flex items-center gap-2">
            <p className={`text-sm font-semibold truncate ${isCurrent ? "text-emerald-400" : "text-white"}`}>
              {track.title}
            </p>
            {isCurrent && isPlaying && <LiveEqualizer />}
          </div>
          <p className="text-xs text-zinc-400 truncate mt-0.5">{artistName}</p>
        </div>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-zinc-950/70 border border-zinc-800 text-[11px] text-zinc-400">
          {track.artist?.username ? `@${track.artist.username}` : "Single"}
        </span>
        <span className="text-xs text-zinc-500 font-mono">#{index + 1}</span>
      </div>
    </div>
  );
}


