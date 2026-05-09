export default function CTASection() {
  return (
    <section className="px-6 md:px-16 py-24">

      <div className="max-w-5xl mx-auto rounded-[2rem] bg-gradient-to-r from-accent/20 to-purple/20 border border-white/10 p-12 text-center backdrop-blur">

        <h2 className="font-syne text-4xl md:text-5xl font-bold mb-6">
          Your safety should never be optional.
        </h2>

        <p className="text-muted text-lg max-w-2xl mx-auto mb-10">
          Join SafeRoute and travel smarter and safer.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">

          <button className="bg-accent hover:opacity-90 transition px-8 py-4 rounded-2xl font-semibold">
            Get Started Free
          </button>

          <button className="border border-white/10 hover:bg-white/5 transition px-8 py-4 rounded-2xl font-semibold">
            Learn More
          </button>

        </div>

      </div>

    </section>
  );
}