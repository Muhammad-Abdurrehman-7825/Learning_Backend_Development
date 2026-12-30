
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Play, Pause, Sparkles, Mic2, Volume2 } from "lucide-react";

const DEMO_TRACKS = [
  { id: 1, title: "Midnight Frequencies", artist: "Kairo Synth", duration: "3:24", bpm: 118, color: "from-emerald-500 to-teal-400" },
  { id: 2, title: "Velvet Horizon", artist: "Nora Vance", duration: "2:58", bpm: 96, color: "from-cyan-500 to-blue-500" },
  { id: 3, title: "Neon Drift", artist: "Echo Collective", duration: "4:10", bpm: 128, color: "from-purple-500 to-emerald-400" },
];

export default function HeroSection({ user }) {
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [selectedDemo, setSelectedDemo] = useState(DEMO_TRACKS[0]);
  const [bars, setBars] = useState([40, 75, 55, 90, 65, 85, 45, 70, 95, 60, 80, 50]);

  useEffect(() => {
    if (!isPlayingDemo) return;
    const interval = setInterval(() => {
      setBars((prev) => prev.map(() => Math.floor(Math.random() * 75) + 20));
    }, 180);
    return () => clearInterval(interval);
  }, [isPlayingDemo]);

  const handleDemoSelect = (track) => {
    if (selectedDemo.id === track.id) {
      setIsPlayingDemo(!isPlayingDemo);
    } else {
      setSelectedDemo(track);
      setIsPlayingDemo(true);
    }
  };

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-16 sm:pb-20 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <div className="lg:col-span-7 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-emerald-400">
          <Sparkles className="w-3.5 h-3.5" />
          Next-Gen Audio Streaming &amp; Creator Platform
        </div>

         <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
          Feel every beat.{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
            Stream without limits.
          </span>
        </h1>

        <p className="text-zinc-400 text-lg max-w-xl leading-relaxed">
          Discover independent tracks, explore mood-curated albums, and publish your own sound directly to the cloud—built for pure, uninterrupted listening.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
          <Link
            to={user ? "/home" : "/register"}
            className="flex items-center gap-2 px-7 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm transition shadow-xl shadow-emerald-500/25"
          >
            <Play className="w-4 h-4 fill-current" />
            {user ? "Launch Player" : "Start Listening Free"}
          </Link>
          <Link
            to={user ? "/home" : "/register"}
            className="flex items-center gap-2 px-7 py-3.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-semibold text-sm transition"
          >
            <Mic2 className="w-4 h-4 text-emerald-400" />
            Publish as Artist
          </Link>
        </div>
      </div>

      <div id="preview" className="lg:col-span-5">
        <div className="bg-zinc-900/90 backdrop-blur-xl border border-zinc-800 rounded-3xl p-6 shadow-2xl">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                Interactive UI Preview
              </p>
              <h3 className="text-lg font-bold mt-0.5">{selectedDemo.title}</h3>
              <p className="text-xs text-zinc-400">{selectedDemo.artist} • {selectedDemo.bpm} BPM</p>
            </div>
            <button
              type="button"
              onClick={() => setIsPlayingDemo(!isPlayingDemo)}
              aria-label="Toggle preview animation"
              className="w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 flex items-center justify-center transition cursor-pointer shadow-lg shadow-emerald-500/20"
            >
              {isPlayingDemo ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
            </button>
          </div>

          <div className="h-28 bg-zinc-950/90 border border-zinc-800/80 rounded-2xl p-4 flex items-end justify-between gap-1.5 mb-5">
            {bars.map((height, idx) => (
              <div
                key={idx}
                style={{ height: isPlayingDemo ? `${height}%` : "22%" }}
                className={`w-full rounded-full bg-gradient-to-t ${selectedDemo.color} transition-all duration-200`}
              />
            ))}
          </div>

          <div className="space-y-2">
            {DEMO_TRACKS.map((track) => {
              const active = selectedDemo.id === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleDemoSelect(track)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm transition cursor-pointer ${
                    active
                      ? "bg-emerald-500/15 border border-emerald-500/40 text-white"
                      : "bg-zinc-950/60 hover:bg-zinc-800/70 border border-transparent text-zinc-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Volume2 className={`w-4 h-4 ${active ? "text-emerald-400" : "text-zinc-500"}`} />
                    <div>
                      <p className="font-medium leading-none">{track.title}</p>
                      <p className="text-xs text-zinc-500 mt-1">{track.artist}</p>
                    </div>
                  </div>
                  <span className="text-xs text-zinc-500 font-mono">{track.duration}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


