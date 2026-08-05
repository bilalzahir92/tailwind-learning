export default function Projects() {

  const projects = [
    {
      title: "Portfolio Website",
      description: "Modern portfolio website built with Next.js and Tailwind CSS.",
      tech: "Next.js + Tailwind CSS"
    },
    {
      title: "Restaurant Website",
      description: "Responsive restaurant landing page with modern UI design.",
      tech: "React + Tailwind CSS"
    },
    {
      title: "E-Commerce Website",
      description: "Online store interface with clean user experience.",
      tech: "React + Supabase"
    }
  ];


  return (
    <section id="projects" className="py-24 bg-gray-950 text-white px-6">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">

          <p className="text-green-500 text-lg">
            My Work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Featured Projects
          </h2>

        </div>


        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-black border border-white/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-green-500 transition duration-300"
            >

              <h3 className="text-2xl font-bold">
                {project.title}
              </h3>

              <p className="text-gray-400 mt-4 leading-7">
                {project.description}
              </p>

              <p className="text-green-400 mt-5">
                {project.tech}
              </p>


              <button className="mt-6 border border-green-500 px-5 py-2 rounded-full hover:bg-green-500 hover:text-black transition">
                View Project
              </button>


            </div>
          ))}

        </div>

      </div>

    </section>
  );
}