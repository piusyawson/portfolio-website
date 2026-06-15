"use client";

import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import GithubIcon from "../../../public/images/github-Icon.svg";
import LinkedinIcon from "../../../public/images/linkedin-Icon.svg";
import Link from "next/link";
import Image from "next/image";

const EmailSection = () => {
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    console.log("FORM SUBMITTED");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    // 🚨 IMPORTANT: detect missing env (this is usually the mobile problem)
    if (!serviceId || !templateId || !publicKey) {
      console.error("Missing EmailJS env variables", {
        serviceId,
        templateId,
        publicKey,
      });

      alert("Email service not configured properly.");
      setLoading(false);
      return;
    }

    const templateParams = {
      email: e.target.email.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
    };

    try {
      console.log("Sending email...");

      const res = await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        publicKey
      );

      console.log("SUCCESS:", res.text);

      setEmailSubmitted(true);
      e.target.reset();
    } catch (error) {
      console.error("EmailJS FULL ERROR:", error);
      alert("Failed to send message. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 px-6 lg:px-16">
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
            project in mind, a question, or just want to connect, feel free to
            reach out. I'll do my best to respond as soon as possible.
          </p>

          {/* Social Links */}
          <div className="flex gap-4 mt-8">
            <Link
              href="https://github.com/piusyawson"
              target="_blank"
              className="p-3 rounded-full bg-[#181818] border border-[#33353F] hover:border-purple-500 transition-all duration-300"
            >
              <Image src={GithubIcon} alt="Github" width={24} height={24} className="invert" />
            </Link>

            <Link
              href="https://www.linkedin.com/in/pius-yawson-56195634a"
              target="_blank"
              className="p-3 rounded-full bg-[#181818] border border-[#33353F] hover:border-purple-500 transition-all duration-300"
            >
              <Image src={LinkedinIcon} alt="LinkedIn" width={24} height={24}  className="invert"/>
            </Link>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-[#181818] border border-[#33353F] rounded-2xl p-8 shadow-xl">
          <form className="flex flex-col" onSubmit={handleSubmit}>
            {/* Email */}
            <div className="mb-6">
              <label className="block text-white mb-2 text-sm font-medium">
                Your Email
              </label>
              <input
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full bg-[#111111] border border-[#33353F] text-white rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Subject */}
            <div className="mb-6">
              <label className="block text-white mb-2 text-sm font-medium">
                Subject
              </label>
              <input
                name="subject"
                type="text"
                required
                placeholder="Let's work together"
                className="w-full bg-[#111111] border border-[#33353F] text-white rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Message */}
            <div className="mb-6">
              <label className="block text-white mb-2 text-sm font-medium">
                Message
              </label>
              <textarea
                name="message"
                rows={6}
                required
                placeholder="Tell me about your project..."
                className="w-full bg-[#111111] border border-[#33353F] text-white rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all"
            >
              {loading ? "Sending..." : "Send Message"}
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