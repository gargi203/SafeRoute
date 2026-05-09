import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SOSDemo from "../components/SOSDemo";
import SafetyMap from "../components/SafetyMap";

export default function Home() {
  return (
    <div className="min-h-screen bg-bg text-white">
      <Navbar />
      <Hero />
      <hr className="border-white/[0.07]" />
      <div className="max-w-5xl mx-auto px-12 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">Core Features</p>
        <h2 className="font-syne font-bold text-4xl mb-4">Everything you need<br />to stay safe</h2>
        <p className="text-muted text-base max-w-md leading-relaxed mb-12">
          From instant emergency alerts to intelligent route recommendations — SafeRoute has your back.
        </p>
        <SOSDemo />
      </div>
      <SafetyMap />
    </div>
  );
}