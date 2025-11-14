export default function Home() {
  const skills: string[] = [
    "HTML",
    "CSS",
    "JavaScript",
    "Typescript",
    "React",
    "Next.js",
  ];

  const projects = [
    {
      id: 1,
      title: "Cryptoplace",
      description: "A cool web app",
      tech: ["React", "TypeScript"],
    },
    {
      id: 2,
      title: "Gemini-clone",
      description: "Another awesome project",
      tech: ["Next.js", "Tailwind"],
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <section className="container mx-auto px-6 py-20">
        <div className="text-center">
          <h1 className="text-5xl md; text-7xl font-bold mb-4">
            Hi, I'm <span className="text-blue-400">Venkatesh</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Full Stack Developer
          </p>
          <div className="space-x-4">
            <button className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg font-semibold transition">
              View Projects
            </button>
            <button className="border border-white hover:bg-white hover:text-gray-900 px-6 py-3 rounded-lg font-semibold transition">
              Contact Me
            </button>
          </div>
        </div>
      </section>
      {/* About Section */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-8 text-center">About Me</h2>
        <div className="max-w-3xl mx-auto">
          <p className="text-gray-300 text-lg leading-relaxed">
            I'm a passionate developer who loves creating beautiful and function
            web applications. I enjoyed learning new technologies and solving
            complex problems.
          </p>
        </div>
      </section>

      {/* Skill Section */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-8 text-center">Skills</h2>
        <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
          {skills.map((skill) => (
            <span
              key={skill}
              className="bg-blue-500/20 border border-blue-400 px-4 py-2 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Project Section */}

      <section className="container mx-auto px-6 py-20">
        <h2 className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-grey-700/50 p-6 rounded-lg hover:bg-gray-700/70 transition"
            >
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-300 mb-4">{project.description}</p>
              <div className="flex gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-sm bg-blue-500/30 px-2 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-8">Contact</h2>
        <div className="text-center">
          <p className="text-gray-300 mb-4">Get in touch with me!</p>
          <a
            href="mailto:your.email@example.com"
            className="text-blue-400 hover-blue-300 text-lg"
          >
            venkateshnaidu512@gmail.com
          </a>
        </div>
      </section>
    </main>
  );
}
