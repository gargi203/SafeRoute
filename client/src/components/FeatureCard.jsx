export default function FeatureCard({
  icon,
  title,
  desc,
  color,
}) {
  return (
    <div className="group relative bg-bg2 border border-white/10 rounded-3xl p-8 hover:border-accent/40 transition-all duration-300 overflow-hidden">

      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition bg-gradient-to-br ${color}`}
      />

      <div className="relative z-10">

        <div
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-3xl mb-6 shadow-lg`}
        >
          {icon}
        </div>

        <h3 className="font-syne text-2xl font-bold mb-4">
          {title}
        </h3>

        <p className="text-muted leading-relaxed text-sm md:text-base">
          {desc}
        </p>

      </div>
    </div>
  );
}