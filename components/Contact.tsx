import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative max-w-5xl mx-auto py-28 px-6"
    >
      <div
        className="
          bg-white/80
          backdrop-blur-xl

          rounded-[36px]

          border
          border-slate-200

          shadow-[0_20px_60px_rgba(0,0,0,0.08)]

          p-12

          text-center

          transition-all
          duration-500

          hover:-translate-y-2
          hover:shadow-[0_25px_70px_rgba(0,0,0,0.12)]
        "
      >
        <span
          className="
            inline-block
            px-5
            py-2
            rounded-full

            bg-blue-100
            text-blue-700

            font-semibold
            mb-5
          "
        >
          Contact
        </span>

        <h2
          className="
            text-5xl
            md:text-6xl
            font-extrabold

            bg-gradient-to-r
            from-blue-600
            via-cyan-500
            to-indigo-600

            bg-clip-text
            text-transparent
            mb-6
          "
        >
          Let's Work Together
        </h2>

        <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-12 leading-8">
          Saya selalu terbuka untuk peluang baru, kolaborasi, maupun
          diskusi mengenai Frontend Development dan UI/UX Design.
          Jangan ragu untuk menghubungi saya.
        </p>

        <div className="flex justify-center gap-6 flex-wrap">

          <a
            href="mailto:putradesta414@gmail.com"
            className="
              w-16
              h-16

              rounded-2xl

              bg-slate-100

              flex
              items-center
              justify-center

              text-2xl
              text-slate-700

              hover:bg-blue-600
              hover:text-white

              transition-all
              duration-300

              hover:scale-110
            "
          >
            <FaEnvelope />
          </a>

          <a
            href="https://github.com/destaputra1213"
            target="_blank"
            rel="noopener noreferrer"
            className="
              w-16
              h-16

              rounded-2xl

              bg-slate-100

              flex
              items-center
              justify-center

              text-2xl
              text-slate-700

              hover:bg-black
              hover:text-white

              transition-all
              duration-300

              hover:scale-110
            "
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/desta-putra-0a5406356"
            target="_blank"
            rel="noopener noreferrer"
            className="
              w-16
              h-16

              rounded-2xl

              bg-slate-100

              flex
              items-center
              justify-center

              text-2xl
              text-slate-700

              hover:bg-blue-600
              hover:text-white

              transition-all
              duration-300

              hover:scale-110
            "
          >
            <FaLinkedin />
          </a>

          <a
            href="https://wa.me/6287715752528?text=Halo%20Desta,%20saya%20tertarik%20dengan%20portfolio%20Anda."
            target="_blank"
            rel="noopener noreferrer"
            className="
              w-16
              h-16

              rounded-2xl

              bg-slate-100

              flex
              items-center
              justify-center

              text-2xl
              text-slate-700

              hover:bg-green-500
              hover:text-white

              transition-all
              duration-300

              hover:scale-110
            "
          >
            <FaWhatsapp />
          </a>

        </div>
      </div>
    </section>
  );
}