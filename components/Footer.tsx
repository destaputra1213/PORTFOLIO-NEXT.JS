export default function Footer() {
  return (
    <footer className="mt-28 border-t border-slate-200 bg-white/70 backdrop-blur-xl">

      <div className="max-w-6xl mx-auto px-6 py-12">

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Logo */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 bg-clip-text text-transparent">
              Desta Putra
            </h2>

            <p className="mt-2 text-slate-600">
              Frontend Developer • UI/UX Enthusiast
            </p>
          </div>

          {/* Navigation */}
          <div className="flex gap-8 text-slate-600 font-medium">

            <a
              href="#about"
              className="hover:text-blue-600 transition"
            >
              About
            </a>

            <a
              href="#skills"
              className="hover:text-blue-600 transition"
            >
              Skills
            </a>

            <a
              href="#projects"
              className="hover:text-blue-600 transition"
            >
              Projects
            </a>

            <a
              href="#contact"
              className="hover:text-blue-600 transition"
            >
              Contact
            </a>

          </div>

        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-slate-200 text-center">

          <p className="text-slate-500 text-sm">
            © 2025 Desta Putra. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}