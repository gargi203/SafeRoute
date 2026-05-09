export default function Hero() {
  return (
    <section className="min-h-[88vh] flex flex-col items-center justify-center text-center px-12 py-20 relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Badge */}
      <div className="flex items-center gap-2 bg-accent/10 border border-accent/25 text-accent2 text-xs font-semibold px-4 py-1.5 rounded-full mb-7 uppercase tracking-widest relative">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        Live Tracking Active
      </div>

      <h1 className="font-syne font-extrabold text-6xl leading-tight tracking-tight mb-6 relative">
        Your safety,<br />
        <span className="text-accent">always within reach.</span>
      </h1>

      <p className="text-muted text-lg max-w-xl leading-relaxed mb-10 font-light">
        Real-time location sharing, instant SOS alerts, and community-driven safety intelligence — built for women who move through the world on their own terms.
      </p>

      <div className="flex gap-4 mb-16 flex-wrap justify-center">
        <a href="#" className="flex items-center gap-2 bg-accent text-white px-7 py-3.5 rounded-xl text-sm font-medium hover:opacity-90 hover:-translate-y-0.5 transition no-underline">
          🛡 Get Protected — Free
        </a>
        <a href="#" className="flex items-center gap-2 border border-white/10 text-white px-7 py-3.5 rounded-xl text-sm font-medium hover:bg-white/5 transition no-underline">
          ▶ See it in action
        </a>
      </div>

      {/* Stats */}
      <div className="flex gap-12 items-center flex-wrap justify-center">
        {[
          { num: "50K+", label: "Active users" },
          { num: "1.2M", label: "Safe trips logged" },
          { num: "< 3s", label: "SOS alert time" },
          { num: "24/7", label: "Monitoring" },
        ].map((stat, i) => (
          <div key={i} className="text-center">
            <div className="font-syne font-bold text-3xl text-white">{stat.num}</div>
            <div className="text-xs text-muted uppercase tracking-widest mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}