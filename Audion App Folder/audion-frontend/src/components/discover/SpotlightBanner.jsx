
import { Link } from "react-router-dom";
import { Play, Pause, Shuffle, Sparkles, Mic2, ArrowRight } from "lucide-react";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function SpotlightBanner({
  user,
  featuredAlbum,
  featuredTrack,
  tracks,
  currentTrack,
  isPlaying,
  onPlayTrack,
  onTogglePlay,
  onShufflePlay,
}) {
  const greeting = getGreeting();
  const displayName = user?.name || user?.username || "Listener";

  const isFeaturedPlaying =
    isPlaying && featuredTrack && currentTrack?._id === featuredTrack._id;

  return (
    <div className="space-y-4">
      {/* Top Greeting & Artist Shortcut */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {greeting}, <span className="text-emerald-400">{displayName}</span>
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
            Ready to dive into today&apos;s soundscape?
          </p>
        </div>

        {user?.role === "artist" && (
          <Link
            to="/studio"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-semibold transition self-start sm:self-auto"
          >
            <Mic2 className="w-3.5 h-3.5" />
            Upload New Release
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>

      {/* Spotlight Hero Card */}
      {(featuredTrack || featuredAlbum) && (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500/25 via-zinc-900 to-cyan-500/15 border border-emerald-500/30 p-6 sm:p-8 shadow-xl">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-950/70 border border-white/10 text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                <Sparkles className="w-3 h-3" />
                Featured Spotlight
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                {featuredTrack ? featuredTrack.title : featuredAlbum.title}
              </h2>

              <p className="text-sm text-zinc-300">
                By{" "}
                <span className="font-semibold text-white">
                  {featuredTrack?.artist?.name ||
                    featuredTrack?.artist?.username ||
                    featuredAlbum?.artist?.name ||
                    featuredAlbum?.artist?.username ||
                    "Audion Creator"}
                </span>
                {featuredAlbum ? ` • Featured Album: ${featuredAlbum.title}` : ""}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {featuredTrack && (
                <button
                  type="button"
                  onClick={() =>
                    isFeaturedPlaying ? onTogglePlay() : onPlayTrack(featuredTrack, tracks)
                  }
                  className="flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm transition cursor-pointer shadow-lg shadow-emerald-500/25"
                >
                  {isFeaturedPlaying ? (
                    <>
                      <Pause className="w-4 h-4 fill-current" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      Play Now
                    </>
                  )}
                </button>
              )}

              {tracks.length > 1 && (
                <button
                  type="button"
                  onClick={onShufflePlay}
                  className="flex items-center gap-2 px-5 py-3 rounded-full bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-700 text-zinc-200 font-semibold text-sm transition cursor-pointer"
                >
                  <Shuffle className="w-4 h-4 text-emerald-400" />
                  Shuffle Mix
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


