const skills = [
  {
    name: "Next.js",
    icon: "⚡",
  },
  {
    name: "React.js",
    icon: "⚛️",
  },
  {
    name: "TypeScript",
    icon: "🔷",
  },
  {
    name: "Tailwind CSS",
    icon: "🎨",
  },
  {
    name: "GitHub",
    icon: "🐙",
  },
  {
    name: "Figma",
    icon: "🖌️",
  },
  {
    name: "UI/UX Design",
    icon: "✨",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto py-28 px-6"
    >
      {/* Heading */}
      <div className="text-center mb-20">

        <span
          className="
          inline-block
          px-5
          py-2

          rounded-full

          bg-gradient-to-r
          from-cyan-100
          to-violet-100

          text-slate-700
          font-semibold
          "
        >
          My Skills
        </span>

        <h2
          className="
          mt-6

          text-5xl
          md:text-6xl

          font-extrabold

          bg-gradient-to-r
          from-cyan-500
          via-blue-600
          to-violet-600

          bg-clip-text
          text-transparent
          "
        >
          Kemampuan
        </h2>

        <p className="mt-6 max-w-2xl mx-auto text-slate-500 leading-8">
          Teknologi dan tools yang saya gunakan untuk membangun website
          modern, responsif, cepat, dan memiliki pengalaman pengguna
          yang optimal.
        </p>

      </div>

      {/* Grid */}
      <div
        className="
        grid
        grid-cols-2
        md:grid-cols-4

        gap-8
        "
      >
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="
            floating
            group

            bg-white/75
            backdrop-blur-xl

            border
            border-white/70

            rounded-[28px]

            p-8

            text-center

            shadow-[0_15px_40px_rgba(0,0,0,0.06)]

            hover:-translate-y-3
            hover:scale-105

            hover:shadow-[0_25px_70px_rgba(59,130,246,0.18)]

            transition-all
            duration-500
            "
          >
            {/* Icon */}
            <div
              className="
              w-20
              h-20

              mx-auto
              mb-6

              rounded-full

              flex
              items-center
              justify-center

              text-4xl

              bg-gradient-to-br
              from-cyan-100
              via-blue-100
              to-violet-100

              group-hover:rotate-12
              group-hover:scale-110

              transition-all
              duration-500
              "
            >
              {skill.icon}
            </div>

            {/* Skill */}
            <h3
              className="
              text-lg

              font-bold

              text-slate-800

              group-hover:text-cyan-600

              transition
              "
            >
              {skill.name}
            </h3>

          </div>
        ))}
      </div>
    </section>
  );
}