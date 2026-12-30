
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Headphones,
  Mic2,
  Radio,
  Search,
  Library,
  UploadCloud,
  Disc3,
  Sliders,
  ArrowRight,
} from "lucide-react";

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-emerald-500/40 transition">
      <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-zinc-400 leading-relaxed">{desc}</p>
    </div>
  );
}

export default function DesireAndActionSection({ user }) {
  const [activeTab, setActiveTab] = useState("listener");

  return (
    <>
      <section id="experience" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-t border-zinc-900">

        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-widest text-emerald-400 font-semibold mb-2">
            Tailored Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">One Platform. Two Powerful Modes.</h2>
          <p className="text-zinc-400 mt-2 text-sm max-w-lg mx-auto">
            Whether you are here to discover your next favorite song or release your own album, Audion adapts to your role.
          </p>

          <div className="inline-flex p-1.5 rounded-full bg-zinc-900 border border-zinc-800 mt-6">
            <button
              type="button"
              onClick={() => setActiveTab("listener")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition cursor-pointer ${activeTab === "listener"
                ? "bg-emerald-500 text-zinc-950 font-semibold"
                : "text-zinc-400 hover:text-white"
                }`}
            >
              <Headphones className="w-4 h-4" />
              Listener Mode
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("artist")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition cursor-pointer ${activeTab === "artist"
                ? "bg-emerald-500 text-zinc-950 font-semibold"
                : "text-zinc-400 hover:text-white"
                }`}
            >
              <Mic2 className="w-4 h-4" />
              Artist Studio Mode
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {activeTab === "listener" ? (
            <>
              <FeatureCard
                icon={<Radio className="w-5 h-5" />}
                title="Uninterrupted Bottom Player"
                desc="Keep your music playing smoothly across page switches with full seek, volume, and track queue controls."
              />
              <FeatureCard
                icon={<Search className="w-5 h-5" />}
                title="Instant Catalog Search"
                desc="Find any song, artist, or album in milliseconds with zero page reloads."
              />
              <FeatureCard
                icon={<Library className="w-5 h-5" />}
                title="Complete Album Views"
                desc="Dive into full-length releases organized by independent artists with clean tracklists."
              />
            </>
          ) : (
            <>
              <FeatureCard
                icon={<UploadCloud className="w-5 h-5" />}
                title="Cloud Audio Hosting"
                desc="Upload audio files directly from your device to fast global CDN storage in one click."
              />
              <FeatureCard
                icon={<Disc3 className="w-5 h-5" />}
                title="Custom Album Builder"
                desc="Group your uploaded singles into cohesive albums and publish them immediately to all listeners."
              />
              <FeatureCard
                icon={<Sliders className="w-5 h-5" />}
                title="Creator-First Control"
                desc="Dedicated Creator Studio workspace built exclusively for verified artist accounts."
              />
            </>
          )}
        </div>
      </section>

      <section id="how-it-works" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-t border-zinc-900">

        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-widest text-emerald-400 font-semibold mb-2">
            Simple Workflow
          </p>
          <h2 className="text-3xl font-bold tracking-tight">How Audion Works</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80">
            <span className="inline-block text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 mb-4">
              STEP 01
            </span>
            <h3 className="text-lg font-semibold mb-2">Pick Your Role</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Sign up in seconds as a Listener to stream music, or register as an Artist to unlock upload tools.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80">
            <span className="inline-block text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 mb-4">
              STEP 02
            </span>
            <h3 className="text-lg font-semibold mb-2">Explore or Publish</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Browse the live catalog of tracks and albums, or upload your own tracks and bundle them into releases.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/80">
            <span className="inline-block text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 mb-4">
              STEP 03
            </span>
            <h3 className="text-lg font-semibold mb-2">Stream Anywhere</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Enjoy instant low-latency playback powered by cloud audio delivery and a persistent web player.
            </p>
          </div>
        </div>
      </section>

      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
        <div className="rounded-3xl bg-gradient-to-br from-emerald-500/20 via-zinc-900 to-cyan-500/10 border border-emerald-500/30 p-7 sm:p-14 text-center shadow-2xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Ready to step inside the sound?
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base max-w-xl mx-auto mt-3">
            Create your free Audion account today to stream full albums, search every track, or upload your own music.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 mt-8">
            <Link
              to={user ? "/home" : "/register"}
              className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm transition shadow-lg shadow-emerald-500/25"
            >
              {user ? "Go to Web Player" : "Create Free Account"}
              <ArrowRight className="w-4 h-4" />
            </Link>
            {!user && (
              <Link
                to="/login"
                className="flex items-center justify-center px-7 py-3.5 rounded-full bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-700 text-zinc-200 font-semibold text-sm transition"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </section>

    </>
  );
}


