
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Disc3, ArrowRight } from "lucide-react";
import HeroSection from "../components/landingpage/HeroSection";
import MoodExplorerSection from "../components/landingpage/MoodExplorerSection";
import HowItWorksAndCTASection from "../components/landingpage/HowItWorksAndCTASection";

export default function LandingPage() {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500 selection:text-zinc-950 overflow-x-hidden">
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
                <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[750px] h-[420px] bg-emerald-500/15 blur-[140px] rounded-full" />
                <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full" />
            </div>

            <header className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between border-b border-zinc-900/80">
                <Link to="/" className="flex items-center gap-2 sm:gap-2.5 group">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition">
                        <Disc3 className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <span className="text-lg sm:text-xl font-bold tracking-tight">Audion</span>
                </Link>

                <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
                    <a href="#discover" className="hover:text-zinc-100 transition">Mood Explorer</a>
                    <a href="#experience" className="hover:text-zinc-100 transition">For Listeners &amp; Artists</a>
                    <a href="#how-it-works" className="hover:text-zinc-100 transition">How It Works</a>
                </nav>

                <div className="flex items-center gap-2 sm:gap-3">
                    {user ? (
                        <Link
                            to="/home"
                            className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs sm:text-sm transition"
                        >
                            <span>Web Player</span>
                            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </Link>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-zinc-300 hover:text-white transition"
                            >
                                Sign In
                            </Link>
                            <Link
                                to="/register"
                                className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs sm:text-sm transition shadow-lg shadow-emerald-500/20"
                            >
                                Get Started
                            </Link>
                        </>
                    )}
                </div>
            </header>


            <HeroSection user={user} />
            <MoodExplorerSection user={user} />
            <HowItWorksAndCTASection user={user} />

            <footer className="relative z-10 border-t border-zinc-900 py-8 text-center text-xs text-zinc-500">
                Audion • Audio Streaming &amp; Creator Platform
            </footer>
        </div>
    );
}


