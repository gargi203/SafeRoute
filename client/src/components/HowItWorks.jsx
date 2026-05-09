export default function HowItWorks() {

  const steps = [
    {
      step: "01",
      title: "Activate Protection",
      desc: "Start SafeRoute before your journey.",
    },
    {
      step: "02",
      title: "Travel Safely",
      desc: "Live tracking monitors your route.",
    },
    {
      step: "03",
      title: "Emergency Response",
      desc: "SOS alerts activate instantly.",
    },
  ];

  return (
    <section className="px-6 md:px-16 py-24 border-t border-white/10">

      <div className="max-w-6xl mx-auto">

        <div className="mb-16 text-center">

          <p className="text-accent uppercase tracking-[0.25em] text-xs font-semibold mb-4">
            HOW IT WORKS
          </p>

          <h2 className="font-syne text-4xl md:text-5xl font-bold mb-6">
            Safety in 3 simple steps
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {steps.map((item, i) => (
            <div
              key={i}
              className="bg-bg2 border border-white/10 rounded-3xl p-8"
            >

              <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent flex items-center justify-center font-bold text-lg mb-6">
                {item.step}
              </div>

              <h3 className="font-syne text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-muted leading-relaxed">
                {item.desc}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}