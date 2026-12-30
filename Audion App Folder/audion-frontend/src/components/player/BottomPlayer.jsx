
import { usePlayer } from "../../context/PlayerContext";
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Music } from "lucide-react";

function formatTime(secs) {
  if (!secs || isNaN(secs)) return "0:00";
  const mins = Math.floor(secs / 60);
  const rem = Math.floor(secs % 60);
  return `${mins}:${rem < 10 ? "0" : ""}${rem}`;
}

export default function BottomPlayer() {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    togglePlay,
    playNext,
    playPrev,
    seek,
    changeVolume,
  } = usePlayer();

  if (!currentTrack) return null;

  return (
    <div className="shrink-0 z-40 bg-zinc-900/95 backdrop-blur-xl border-t border-zinc-800 px-3 sm:px-8 py-2.5 sm:py-3">
      {/* Mobile-only slim progress bar at top edge */}
      <div className="sm:hidden mb-2 flex items-center gap-2 text-[10px] text-zinc-400 font-mono">
        <span>{formatTime(currentTime)}</span>
        <input
          type="range"
          min={0}
          max={duration || 0}
          value={currentTime}
          onChange={(e) => seek(Number(e.target.value))}
          className="w-full accent-emerald-500 h-1 bg-zinc-700 rounded-lg cursor-pointer"
        />
        <span>{formatTime(duration)}</span>
      </div>

      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 sm:gap-4">
        {/* Track Info */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 sm:flex-initial sm:w-1/4">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <Music className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="truncate">
            <p className="text-xs sm:text-sm font-semibold text-white truncate">
              {currentTrack.title}
            </p>
            <p className="text-[11px] sm:text-xs text-zinc-400 truncate">
              {currentTrack.artist?.name || currentTrack.artist?.username || "Audion Artist"}
            </p>
          </div>
        </div>

        {/* Playback Controls + Desktop Seek Bar */}
        <div className="flex flex-col items-center gap-1.5 sm:flex-1 sm:max-w-xl shrink-0">
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={playPrev}
              className="text-zinc-400 hover:text-white transition cursor-pointer p-1"
            >
              <SkipBack className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 flex items-center justify-center transition cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
              ) : (
                <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
              )}
            </button>
            <button
              type="button"
              onClick={playNext}
              className="text-zinc-400 hover:text-white transition cursor-pointer p-1"
            >
              <SkipForward className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          <div className="hidden sm:flex w-full items-center gap-2.5 text-[11px] text-zinc-400 font-mono">
            <span>{formatTime(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={duration || 0}
              value={currentTime}
              onChange={(e) => seek(Number(e.target.value))}
              className="w-full accent-emerald-500 h-1 bg-zinc-700 rounded-lg cursor-pointer"
            />
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Desktop Volume */}
        <div className="hidden sm:flex items-center justify-end gap-2 w-1/4">
          <button
            type="button"
            onClick={() => changeVolume(volume > 0 ? 0 : 0.8)}
            className="text-zinc-400 hover:text-white cursor-pointer"
          >
            {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => changeVolume(Number(e.target.value))}
            className="w-24 accent-emerald-500 h-1 bg-zinc-700 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}



