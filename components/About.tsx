import FadeIn from "./FadeIn";

export default function About() {
  return (
    <FadeIn>
      <section
        id="about"
        className="max-w-5xl mx-auto py-28 px-6"
      >
        <div
          className="
          rounded-[40px]

          bg-white/65
          backdrop-blur-3xl

          border
          border-white/60

          shadow-[0_25px_80px_rgba(0,0,0,0.08)]

          p-12
          md:p-16

          transition-all
          duration-500

          hover:-translate-y-2
          hover:shadow-[0_35px_90px_rgba(59,130,246,0.15)]
          "
        >
          <div className="text-center mb-10">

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
              About Me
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
              Tentang Saya
            </h2>

          </div>

          <div className="max-w-3xl mx-auto">

            <p
              className="
              text-lg
              md:text-xl

              leading-9

              text-slate-600

              text-center
              "
            >
              Saya adalah mahasiswa
              <span className="font-semibold text-slate-800">
                {" "}Teknik Informatika{" "}
              </span>
              yang memiliki minat besar pada
              <span className="font-semibold text-cyan-600">
                {" "}Frontend Development{" "}
              </span>
              dan
              <span className="font-semibold text-violet-600">
                {" "}UI/UX Design
              </span>.
            </p>

            <p
              className="
              mt-8

              text-lg

              leading-9

              text-slate-500

              text-center
              "
            >
              Saya terbiasa menggunakan
              <span className="font-semibold text-slate-700">
                {" "}Next.js,
              </span>
              <span className="font-semibold text-slate-700">
                {" "}React,
              </span>
              <span className="font-semibold text-slate-700">
                {" "}TypeScript,
              </span>
              <span className="font-semibold text-slate-700">
                {" "}Tailwind CSS,
              </span>
              <span className="font-semibold text-slate-700">
                {" "}GitHub,
              </span>
              dan
              <span className="font-semibold text-slate-700">
                {" "}Figma
              </span>
              {" "}untuk membangun website modern yang responsif, cepat, dan memiliki pengalaman pengguna yang nyaman.
            </p>

          </div>
        </div>
      </section>
    </FadeIn>
  );
}