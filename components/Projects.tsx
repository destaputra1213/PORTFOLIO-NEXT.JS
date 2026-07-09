import Image from "next/image";
import FadeIn from "./FadeIn";

const projects = [
  {
    title: "Buy Cake UI Design",
    image: "/welcome-buy-cake.png",
    description:
      "Mobile application UI design for online cake ordering. Designed in Figma with focus on user experience and modern visual design.",
    tech: ["Figma", "UI Design", "UX Design"],
    link: "https://www.figma.com/design/Bpo8V57swtqXKUcxUIjpGX/buy-cake?node-id=0-1&t=UMXdfP44O32VNNOZ-1",
  },
  {
    title: "E-Commerce Shoe Store",
    image: "/halaman-shoe.png",
    description:
      "Modern e-commerce shoe store interface focusing on product discovery and shopping experience.",
    tech: ["Figma", "Prototype", "UI/UX"],
    link: "https://www.figma.com/design/EDXhTImYUR7J2rpEnFJeLS/E-commerce-shoe?node-id=0-1&m=dev&t=ayQWNhfMaMALq4Sl-",
  },
  {
    title: "Clothing E-Commerce",
    image: "/clothing-ecommers.png",
    description:
      "Modern clothing e-commerce UI design focusing on seamless shopping experience, clean product catalog, and intuitive user interface.",
    tech: ["Figma", "UI Design", "Prototype"],
    link: "https://www.figma.com/design/gtuLauGRXbWcsBzo7L476R/Clothing-E-commers?node-id=20-250&t=d2ZlM1UN94xV2kRQ-1",
  },
];

export default function Projects() {
  return (
    <FadeIn>
      <section
        id="projects"
        className="relative max-w-7xl mx-auto py-28 px-6"
      >
        {/* Heading */}
        <div className="text-center mb-20">
          <span className="inline-block px-5 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold mb-5">
            My Portfolio
          </span>

          <h2 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 bg-clip-text text-transparent">
            Featured Projects
          </h2>

          <p className="mt-5 text-slate-600 max-w-2xl mx-auto">
            Berikut beberapa hasil desain UI/UX dan Frontend yang telah saya
            kerjakan menggunakan Figma dan teknologi modern.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="
                group
                overflow-hidden
                rounded-3xl

                bg-white/80
                backdrop-blur-xl

                border
                border-slate-200

                shadow-lg

                hover:-translate-y-3
                hover:shadow-2xl

                transition-all
                duration-500
              "
            >
              {/* Image */}
              <div className="overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={900}
                  className="
                    w-full
                    h-[340px]
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-105
                  "
                />
              </div>

              {/* Content */}
              <div className="p-7">

                <h3 className="text-2xl font-bold text-slate-800 mb-4">
                  {project.title}
                </h3>

                <p className="text-slate-600 leading-7 mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="
                        px-3
                        py-1
                        rounded-full
                        text-sm

                        bg-blue-50
                        text-blue-700
                        border
                        border-blue-100
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex
                    justify-center
                    items-center

                    w-full

                    py-3

                    rounded-xl

                    bg-gradient-to-r
                    from-blue-600
                    to-cyan-500

                    text-white
                    font-semibold

                    hover:scale-105

                    transition
                  "
                >
                  View Design →
                </a>

              </div>
            </div>
          ))}
        </div>
      </section>
    </FadeIn>
  );
}