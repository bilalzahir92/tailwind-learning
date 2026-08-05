export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-950 text-white px-6">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <p className="text-green-500 text-lg mb-3">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            I Build Modern & Responsive Websites
          </h2>
        </div>


        {/* Right Side */}
        <div>

          <p className="text-gray-400 text-lg leading-8 mb-6">
            I am Muhammad Bilal, a Frontend Developer specializing in
            React, Next.js and Tailwind CSS. I create clean, fast and
            user-friendly websites with modern UI designs.
          </p>


          <p className="text-gray-400 text-lg leading-8">
            My goal is to transform ideas into professional digital
            experiences with responsive layouts and smooth interactions.
          </p>


          <button className="mt-8 bg-green-600 px-7 py-3 rounded-full text-white hover:bg-green-500 transition">
            Download CV
          </button>

        </div>

      </div>

    </section>
  );
}