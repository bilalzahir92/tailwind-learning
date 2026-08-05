export default function Skills() {

  const skills = [
    {
      name: "HTML",
      level: "Advanced"
    },
    {
      name: "CSS",
      level: "Advanced"
    },
    {
      name: "JavaScript",
      level: "Intermediate"
    },
    {
      name: "React.js",
      level: "Intermediate"
    },
    {
      name: "Next.js",
      level: "Intermediate"
    },
    {
      name: "Tailwind CSS",
      level: "Advanced"
    },
  ];


  return (
    <section id="skills" className="py-24 bg-black text-white px-6">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">

          <p className="text-green-500 text-lg">
            My Skills
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Technologies I Use
          </h2>

        </div>


        {/* Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-gray-900 border border-white/10 rounded-2xl p-6 hover:border-green-500 hover:-translate-y-2 transition duration-300"
            >

              <h3 className="text-2xl font-semibold">
                {skill.name}
              </h3>

              <p className="text-gray-400 mt-2">
                {skill.level}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}