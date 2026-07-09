export default function Navbar() {
  return (
    <nav
      className="
      fixed
      top-0
      left-0
      right-0
      z-50

      bg-slate-900/70
      backdrop-blur-2xl

      border-b
      border-white/10

      shadow-[0_8px_30px_rgba(0,0,0,0.12)]
      "
    >
      <div
        className="
        max-w-6xl
        mx-auto
        px-6
        py-4

        flex
        justify-between
        items-center
        "
      >
        <h1 className="text-2xl font-bold text-white">
          Desta
          <span className="text-cyan-400">.</span>
        </h1>

        <div
          className="
          hidden
          md:flex
          gap-8

          text-slate-200
          font-medium
          "
        >
          <a
            href="#about"
            className="hover:text-cyan-400 transition"
          >
            About
          </a>

          <a
            href="#skills"
            className="hover:text-cyan-400 transition"
          >
            Skills
          </a>

          <a
            href="#projects"
            className="hover:text-cyan-400 transition"
          >
            Projects
          </a>

          <a
            href="#contact"
            className="hover:text-cyan-400 transition"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}