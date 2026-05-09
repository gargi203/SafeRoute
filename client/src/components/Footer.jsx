export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 md:px-16 py-8">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        <h2 className="font-syne text-xl font-bold">
          SafeRoute
        </h2>

        <div className="flex items-center gap-6 text-sm text-muted">

          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Contact</a>

        </div>

      </div>

    </footer>
  );
}