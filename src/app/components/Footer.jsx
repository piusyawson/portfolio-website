import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t border-[#33353F] text-white">
      <div className="container mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold">
              Pius<span className="text-purple-500">.</span>
            </h2>
            <p className="text-slate-400 mt-3">
              Frontend Developer passionate about building modern,
              responsive, and user-friendly web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="#about">About</Link></li>
              <li><Link href="#projects">Projects</Link></li>
              <li><Link href="#contact">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-3">Contact</h3>
            <ul className="space-y-2 text-slate-400">
              <li>📧 yawsonpius16@gmail.com</li>
              <li>📱 +233 50 931 9252</li>
              <li>📍 Accra, Ghana</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#33353F] mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Pius Yawson. All rights reserved.
          </p>

          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="https://github.com/piusyawson" target="_blank">
              GitHub
            </Link>
            <Link href="https://www.linkedin.com/in/pius-yawson-56195634a?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank">
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;