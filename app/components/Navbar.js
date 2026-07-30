export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="text-2xl font-bold text-white">
          Bilal<span className="text-green-500">.</span>
        </a>


        {/* Links */}
        <div className="hidden md:flex gap-8 text-gray-300">

          <a href="#home" className="hover:text-green-500 transition">
            Home
          </a>

          <a href="#about" className="hover:text-green-500 transition">
            About
          </a>

          <a href="#skills" className="hover:text-green-500 transition">
            Skills
          </a>

          <a href="#projects" className="hover:text-green-500 transition">
            Projects
          </a>

          <a href="#contact" className="hover:text-green-500 transition">
            Contact
          </a>

        </div>


        {/* Button */}
        <a
          href="#contact"
          className="bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-500 transition"
        >
          Hire Me
        </a>

      </div>

    </nav>
  );
}