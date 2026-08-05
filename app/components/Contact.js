"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { error } = await supabase
      .from("contacts")
      .insert([formData]);

    if (error) {
      alert("Error: " + error.message);
      console.log(error);
      return;
    }

    alert("Message Sent Successfully!");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="py-24 bg-gray-950 text-white px-6"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-green-500 text-lg">
            Contact Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Let's Create Something Amazing
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Side */}
          <div className="bg-black border border-white/10 rounded-3xl p-8">

            <h3 className="text-3xl font-bold mb-5">
              Get In Touch
            </h3>

            <p className="text-gray-400 leading-8 mb-8">
              Have a project in mind? I would love to hear your ideas
              and help you create a modern digital experience.
            </p>

            <div className="space-y-5">

              <div>
                <p className="text-green-500">Email</p>
                <p className="text-gray-300">
                  bilal@example.com
                </p>
              </div>

              <div>
                <p className="text-green-500">Location</p>
                <p className="text-gray-300">
                  Pakistan
                </p>
              </div>

              <div>
                <p className="text-green-500">Available For</p>
                <p className="text-gray-300">
                  Freelance Projects
                </p>
              </div>

            </div>

          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-black border border-white/10 rounded-3xl p-8 space-y-5"
          >

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full bg-gray-900 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-green-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-gray-900 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-green-500"
            />

            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full bg-gray-900 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-green-500"
            />

            <button
              type="submit"
              className="w-full bg-green-600 py-4 rounded-xl font-semibold hover:bg-green-500 transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}