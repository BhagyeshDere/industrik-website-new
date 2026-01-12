"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "HOME", href: "/" },
  { name: "ABOUT", href: "/about" },
  { name: "MACHINES", href: "/machines" },
  { name: "PROCESS", href: "/process" },
  { name: "QUALITY", href: "/quality" },
  { name: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="mx-auto max-w-7xl px-6">
        <div
          className="
            mt-4 flex items-center justify-between
            rounded-xl
            border border-white/10
            bg-black/70 backdrop-blur-xl
            shadow-[0_0_45px_rgba(0,120,255,0.12)]
          "
        >
          {/* ================= LOGO ================= */}
          <Link href="/" className="flex items-center gap-4 px-6 py-4 group">
            {/* Logo Icon */}
            <div
              className="
                relative h-11 w-11 flex items-center justify-center
                rounded-lg
                bg-gradient-to-br from-blue-600/20 to-cyan-500/10
                border border-blue-500/40
                group-hover:shadow-[0_0_30px_rgba(59,130,246,0.7)]
                transition-all duration-300
              "
            >
              <Image
                src="/images/logo.png"
                alt="INDUSTRIK Logo"
                width={70}
                height={70}
                className="object-contain"
                priority
              />
            </div>

            {/* Brand Text */}
            <div className="leading-none">
              <p
                className="
                  text-white text-lg font-bold
                  tracking-[0.22em]
                  group-hover:text-blue-400
                  transition
                "
              >
                INDUSTRIK
              </p>
             
            </div>
          </Link>

          {/* ================= NAV LINKS ================= */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`
                    relative text-sm tracking-[0.28em]
                    transition duration-300
                    ${active ? "text-blue-500" : "text-gray-300 hover:text-white"}
                  `}
                >
                  {link.name}

                  {/* Active underline */}
                  <span
                    className={`
                      absolute -bottom-2 left-0 h-[2px]
                      bg-blue-500 transition-all duration-300
                      ${active ? "w-full" : "w-0 hover:w-full"}
                    `}
                  />
                </Link>
              );
            })}
          </nav>

          {/* ================= CTA ================= */}
          <div className="px-4">
            <Link
              href="/contact"
              className="
                inline-flex items-center justify-center
                px-7 py-3
                text-sm font-semibold tracking-wide
                text-white
                bg-gradient-to-r from-blue-500 to-blue-600
                hover:from-blue-600 hover:to-blue-700
                transition rounded-md
                shadow-[0_0_25px_rgba(59,130,246,0.35)]
              "
            >
              GET QUOTE
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
