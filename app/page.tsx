
const projects = [
  {
    name: "LinkFlow",
    description:
      "A URL shortening application that creates unique short links, stores them persistently and tracks link clicks.",
    technologies: ["Next.js", "TypeScript", "Prisma", "Neon PostgreSQL"],
    image: "/projects/linkflow.png",
    live: "https://linkflow.vercel.app/",
    github: "https://github.com/njerii-dev/linkflow",
  },
  {
    name: "SokoTrack",
    description:
      "A Nairobi Securities Exchange portfolio tracker for recording stock prices, purchases, sales and portfolio performance.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Recharts"],
    image: "/projects/sokotrack.png",
    live: "https://nse-portfolio-tracker-ruddy.vercel.app/",
    github: "https://github.com/njerii-dev/nse-portfolio-tracker",
  },
  {
    name: "RiftShop",
    description:
      "A modern e-commerce platform with responsive design and a smooth shopping experience.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    image: "/projects/riftshophomepage.png",
    live: "https://riftshop.vercel.app/",
    github: "https://github.com/njerii-dev/riftshop",
  },
  {
    name: "CivNet",
    description:
      "A community engagement platform designed to improve civic interaction.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    image: "/projects/civnethomepage.png",
    live: "https://civnet-rose.vercel.app/",
    github: "https://github.com/njerii-dev/civnet",
  },
  {
    name: "Bakers",
    description:
      "An online bakery and cake ordering platform with a modern user experience.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    image: "/projects/cakedwithushomepage.png",
    live: "https://cakedwithus.joyne.co.ke/",
    github: "",
  },
];

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "PostgreSQL",
  "Neon",
  "Prisma ORM",
  "REST APIs",
  "Git & GitHub",
  "Vercel",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 font-medium tracking-widest text-blue-400">
          SOFTWARE ENGINEER | FULL-STACK DEVELOPER
        </p>

        <h1 className="mb-6 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-6xl font-bold text-transparent md:text-8xl">
          Njeri
        </h1>

        <p className="mb-8 max-w-3xl text-xl text-gray-300">
          I build modern web applications, solve real-world problems and
          turn ideas into functional digital experiences.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://github.com/njerii-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200"
          >
            GitHub
          </a>

          <a
            href="#projects"
            className="rounded-lg border border-gray-600 px-6 py-3 transition hover:border-white"
          >
            View Projects
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="mb-6 text-4xl font-bold">About Me</h2>
        <p className="max-w-4xl leading-8 text-gray-300">
          I am a passionate Software Developer focused on building modern, responsive and user-centred web applications.

I work across the frontend and backend, using technologies such as JavaScript, TypeScript, React, Next.js, Node.js and PostgreSQL. I enjoy turning ideas into practical solutions, designing functional interfaces, building APIs and working with databases.

Through projects such as LinkFlow and SokoTrack, I have gained hands-on experience developing and deploying full-stack applications, integrating databases and solving real-world technical challenges.

I am continuously expanding my technical knowledge, strengthening my problem-solving skills and learning to write clean, maintainable code. I value collaboration, curiosity and the opportunity to contribute to meaningful software projects.
        </p>
      </section>

      {/* Skills Section */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="mb-10 text-4xl font-bold">Technical Skills</h2>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="rounded-xl border border-gray-700 p-5 text-center text-gray-200 transition hover:border-blue-500 hover:bg-gray-900"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-4 text-4xl font-bold">Featured Projects</h2>
        <p className="mb-10 text-gray-400">
          A selection of applications I have designed and developed.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.name}
              className="overflow-hidden rounded-xl border border-gray-700 transition duration-300 hover:-translate-y-2 hover:border-blue-500"
            >
              <img
                src={project.image}
                alt={`${project.name} application screenshot`}
                className="h-48 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="mb-3 text-2xl font-semibold">
                  {project.name}
                </h3>

                <p className="mb-4 leading-7 text-gray-300">
                  {project.description}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-gray-800 px-3 py-1 text-xs text-blue-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-blue-400 hover:underline"
                  >
                    Live Demo →
                  </a>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-gray-300 hover:text-white hover:underline"
                    >
                      GitHub →
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="mb-8 text-4xl font-bold">Let's Connect</h2>

        <p className="mb-6 text-gray-300">
          I am open to opportunities, collaborations and connecting
          with other developers.
        </p>

        <div className="space-y-4 text-gray-300">
          <p>
            Email:{" "}
            <a
              href="mailto:njeriijoy216@gmail.com"
              className="text-blue-400 hover:underline"
            >
              njeriijoy216@gmail.com
            </a>
          </p>

          <p>
            GitHub:{" "}
            <a
              href="https://github.com/njerii-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              github.com/njerii-dev
            </a>
          </p>
        </div>
      </section>

      <footer className="border-t border-gray-800 px-6 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Njeri. Built with Next.js and Tailwind CSS.
      </footer>
    </main>
  );
}
