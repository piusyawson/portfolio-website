"use client";

import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import GithubIcon from "../../../public/images/github-Icon.svg";
import LinkedinIcon from "../../../public/images/linkedin-Icon.svg";
import Link from "next/link";
import Image from "next/image";

const EmailSection = () => {
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const templateParams = {
      email: e.target.email.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
    };

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        templateParams,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
        );

      setEmailSubmitted(true);
      e.target.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("Failed to send message. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-6 lg:px-16"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-1/4 -z-10">
        <div className="h-72 w-72 rounded-full bg-purple-500/20 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* Left Side */}
        <div>
          <div className="mb-6">
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              Let's Connect
            </h2>

            <div className="w-20 h-1 bg-purple-500 rounded-full mt-3"></div>
          </div>

          <p className="text-gray-400 text-lg leading-relaxed max-w-md">
            I'm currently looking for new opportunities. Whether you have a
            project in mind, a question, or just want to connect, feel free
            to reach out. I'll do my best to respond as soon as possible.
          </p>

          {/* Social Links */}
          <div className="flex gap-4 mt-8">
            <Link
              href="https://github.com/in/piusyawson"
              target="_blank"
              className="p-3 rounded-full bg-[#181818] border border-[#33353F] hover:border-purple-500 transition-all duration-300"
            >
              <Image
                src={GithubIcon}
                alt="Github"
                width={24}
                height={24}
                className="invert"
              />
            </Link>

            <Link
              href="https://linkedin.com/in/piusyawson"
              target="_blank"
              className="p-3 rounded-full bg-[#181818] border border-[#33353F] hover:border-purple-500 transition-all duration-300"
            >
              <Image
                src={LinkedinIcon}
                alt="LinkedIn"
                width={24}
                height={24}
                className="invert"
              />
            </Link>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-[#181818] border border-[#33353F] rounded-2xl p-8 shadow-xl">
          <form className="flex flex-col" onSubmit={handleSubmit}>
            {/* Email */}
            <div className="mb-6">
              <label
                htmlFor="email"
                className="block text-white mb-2 text-sm font-medium"
              >
                Your Email
              </label>

              <input
                name="email"
                type="email"
                id="email"
                required
                placeholder="you@example.com"
                className="
                  w-full
                  bg-[#111111]
                  border
                  border-[#33353F]
                  text-white
                  rounded-xl
                  px-4
                  py-3
                  focus:outline-none
                  focus:border-purple-500
                  focus:ring-1
                  focus:ring-purple-500
                  transition
                "
              />
            </div>

            {/* Subject */}
            <div className="mb-6">
              <label
                htmlFor="subject"
                className="block text-white mb-2 text-sm font-medium"
              >
                Subject
              </label>

              <input
                name="subject"
                type="text"
                id="subject"
                required
                placeholder="Let's work together"
                className="
                  w-full
                  bg-[#111111]
                  border
                  border-[#33353F]
                  text-white
                  rounded-xl
                  px-4
                  py-3
                  focus:outline-none
                  focus:border-purple-500
                  focus:ring-1
                  focus:ring-purple-500
                  transition
                "
              />
            </div>

            {/* Message */}
            <div className="mb-6">
              <label
                htmlFor="message"
                className="block text-white mb-2 text-sm font-medium"
              >
                Message
              </label>

              <textarea
                name="message"
                id="message"
                rows={6}
                required
                placeholder="Tell me about your project..."
                className="
                  w-full
                  bg-[#111111]
                  border
                  border-[#33353F]
                  text-white
                  rounded-xl
                  px-4
                  py-3
                  focus:outline-none
                  focus:border-purple-500
                  focus:ring-1
                  focus:ring-purple-500
                  transition
                "
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="
                w-full
                bg-purple-600
                hover:bg-purple-700
                text-white
                font-semibold
                py-3
                rounded-xl
                transition-all
                duration-300
                hover:shadow-lg
                hover:shadow-purple-500/30
              "
            >
              Send Message
            </button>

            {emailSubmitted && (
              <p className="text-green-500 text-sm mt-4">
                ✅ Message sent successfully!
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default EmailSection;