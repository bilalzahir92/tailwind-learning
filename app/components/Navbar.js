"use client";

import { useState } from "react";

export default function Navbar() {

  const [open, setOpen] = useState(false);

  const menu = [
    {
      name: "Home",
      link: "#home"
    },
    {
      name: "About",
      link: "#about"
    },
    {
      name: "Skills",
      link: "#skills"
    },
    {
      name: "Projects",
      link: "#projects"
    },
    {
      name: "Contact",
      link: "#contact"
    }
  ];


  return (

    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">


      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">


        {/* Logo */}

        <a 
          href="#home"
          className="text-2xl font-bold text-white"
        >
          Bilal<span className="text-green-500">.</span>
        </a>



        {/* Desktop Menu */}

        <div className="hidden md:flex items-center gap-8">

          {
            menu.map((item)=>(

              <a
                key={item.name}
                href={item.link}
                className="text-gray-300 hover:text-green-500 transition"
              >
                {item.name}
              </a>

            ))
          }

        </div>



        {/* Desktop Button */}

        <a
          href="#contact"
          className="hidden md:block bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-500 transition"
        >
          Hire Me
        </a>




        {/* Mobile Menu Button */}

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-3xl"
        >
          {open ? "✕" : "☰"}
        </button>


      </div>




      {/* Mobile Menu */}

      {
        open && (

          <div className="md:hidden bg-black border-t border-white/10 px-6 py-6">


            <div className="flex flex-col gap-5">

              {
                menu.map((item)=>(

                  <a
                    key={item.name}
                    href={item.link}
                    onClick={() => setOpen(false)}
                    className="text-gray-300 text-lg hover:text-green-500 transition"
                  >
                    {item.name}
                  </a>

                ))
              }



              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="bg-green-600 text-white text-center py-3 rounded-full"
              >
                Hire Me
              </a>


            </div>


          </div>

        )
      }


    </nav>

  );
}