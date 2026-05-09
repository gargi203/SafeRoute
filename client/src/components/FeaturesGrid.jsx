import FeatureCard from "./FeatureCard";

export default function FeaturesGrid() {

  const features = [
    {
      icon: "🛡️",
      title: "Instant SOS Alerts",
      desc: "Trigger emergency alerts instantly with live GPS tracking.",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: "📍",
      title: "Live Location Sharing",
      desc: "Share your location in real time with trusted contacts.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: "🗺️",
      title: "Safe Route Suggestions",
      desc: "AI-assisted safer route recommendations.",
      color: "from-violet-500 to-purple-500",
    },
    {
      icon: "🚨",
      title: "Emergency Services",
      desc: "Quick access to nearby police and hospitals.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: "👥",
      title: "Community Reports",
      desc: "Report unsafe zones anonymously.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: "📶",
      title: "Offline SOS Backup",
      desc: "Emergency SMS works without internet.",
      color: "from-yellow-500 to-amber-500",
    },
  ];

  return (
    <section className="px-6 md:px-16 py-24">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            icon={feature.icon}
            title={feature.title}
            desc={feature.desc}
            color={feature.color}
          />
        ))}

      </div>

    </section>
  );
}