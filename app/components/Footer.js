import { FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white px-6 pt-20 pb-8">

      <div className="max-w-6xl mx-auto">

        {/* Top Footer */}
        <div className="grid md:grid-cols-2 gap-10 items-center">


          {/* Left */}
          <div>

            <h2 className="text-4xl md:text-5xl font-bold">
              Let's create
              <span className="text-green-500"> something</span>
              <br />
              amazing together.
            </h2>

            <p className="text-gray-400 mt-5 max-w-md leading-7">
              I'm available for freelance projects and collaborations.
              Let's build modern and responsive digital experiences.
            </p>


            <button className="mt-8 bg-green-600 px-8 py-3 rounded-full hover:bg-green-500 transition">
              Let's Talk
            </button>

          </div>



          {/* Right */}
          <div className="flex md:justify-end">

            <div className="bg-black border border-white/10 rounded-3xl p-8 w-full md:w-80">

              <h3 className="text-xl font-semibold mb-6">
                Connect With Me
              </h3>


              <div className="space-y-4 text-gray-400">

                <p className="hover:text-green-500 transition cursor-pointer">
                  Github ↗
                </p>

                <p className="hover:text-green-500 transition cursor-pointer">
                  LinkedIn ↗
                </p>

                <p className="hover:text-green-500 transition cursor-pointer">
                  Instagram ↗
                </p>

                <p className="hover:text-green-500 transition cursor-pointer">
                  Email ↗
                </p>

              </div>

            </div>

          </div>


        </div>



        {/* Bottom */}
        <div className="border-t border-white/10 mt-16 pt-6 flex flex-col md:flex-row justify-between gap-4">

          <p className="text-gray-500 text-sm">
            © 2026 Muhammad Bilal. All rights reserved.
          </p>


          <p className="text-gray-500 text-sm">
            Frontend Developer • React • Next.js • Tailwind CSS
          </p>

        </div>


      </div>

    </footer>
  );
}