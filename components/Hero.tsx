import Image from "next/image";
import { FaDownload, FaGithub } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-44 pb-32">
      <div
        className="
          relative
          bg-white/80
          backdrop-blur-xl
          border
          border-white/60
          rounded-[40px]
          shadow-[0_20px_60px_rgba(0,0,0,0.06)]
          p-12
          md:p-16
          text-center
        "
      >
        {/* Profile */}
        <Image
          src="/profile-desta.png"
          alt="Desta Putra"
          width={180}
          height={180}
          className="
            rounded-full
            mx-auto
            mb-8
            border-4
            border-white
            shadow-xl
            hover:scale-105
            transition
            duration-500
          "
        />

        {/* Badge */}
        <span
          className="
            inline-block
            px-5
            py-2
            rounded-full
            bg-indigo-100
            text-indigo-700
            font-medium
            mb-8
          "
        >
          Frontend Developer • UI/UX Enthusiast
        </span>

        {/* Heading */}
        <h1
          className="
            text-5xl
            md:text-7xl
            font-extrabold
            leading-tight
            text-slate-900
          "
        >
          Building Modern
          <br />
          <span
            className="
              bg-gradient-to-r
              from-indigo-600
              via-purple-600
              to-cyan-500
              bg-clip-text
              text-transparent
            "
          >
            Web Experiences
          </span>
        </h1>

        {/* Description */}
        <p
          className="
            max-w-2xl
            mx-auto
            mt-8
            mb-12
            text-lg
            leading-8
            text-slate-600
          "
        >
          Saya membangun website modern, responsif, dan interaktif menggunakan
          Next.js, React, TypeScript, Tailwind CSS, GitHub, serta Figma dengan
          fokus pada performa dan pengalaman pengguna.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-14">

          <a
            href="#contact"
            className="
              px-8
              py-3
              rounded-xl
              bg-gradient-to-r
              from-indigo-600
              via-purple-600
              to-cyan-500
              text-white
              font-semibold
              shadow-lg
              hover:scale-105
              transition
            "
          >
            Hubungi Saya
          </a>

          <a
            href="/CV-Desta-Putra.pdf"
            download
            className="
              inline-flex
              items-center
              gap-2
              px-8
              py-3
              rounded-xl
              bg-white
              border
              border-slate-300
              text-slate-700
              font-semibold
              shadow-md
              hover:bg-slate-100
              hover:scale-105
              transition
            "
          >
            <FaDownload />
            Download CV
          </a>

          <a
            href="https://github.com/destaputra1213"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              gap-2
              px-8
              py-3
              rounded-xl
              bg-white
              border
              border-slate-300
              text-slate-700
              font-semibold
              shadow-md
              hover:bg-slate-100
              hover:scale-105
              transition
            "
          >
            <FaGithub />
            GitHub
          </a>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-3 max-w-lg mx-auto gap-8">

          <div>
            <h3 className="text-4xl font-bold text-indigo-600">
              3+
            </h3>
            <p className="mt-2 text-slate-500">
              Projects
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-indigo-600">
              7+
            </h3>
            <p className="mt-2 text-slate-500">
              Skills
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-indigo-600">
              100%
            </h3>
            <p className="mt-2 text-slate-500">
              Passion
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}