export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center text-center bg-gradient-to-br from-black via-gray-900 to-green-950 px-6">

      <div className="max-w-3xl">

        <p className="text-green-400 text-lg mb-4">
          Welcome to my portfolio
        </p>

        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
          Muhammad Bilal
        </h1>

        <h2 className="text-2xl md:text-4xl font-semibold text-gray-300 mt-4">
          Frontend Developer
        </h2>

        <p className="text-gray-400 mt-6 text-lg leading-8">
          I create modern, responsive and user-friendly websites
          using React, Next.js and Tailwind CSS.
        </p>


        <div className="flex justify-center gap-4 mt-8">

          <button className="bg-green-600 text-white px-7 py-3 rounded-full hover:bg-green-500 transition duration-300">
            View Projects
          </button>

          <button className="border border-green-500 text-green-400 px-7 py-3 rounded-full hover:bg-green-500 hover:text-white transition duration-300">
            Contact Me
          </button>

        </div>

      </div>

    </section>
  );
}