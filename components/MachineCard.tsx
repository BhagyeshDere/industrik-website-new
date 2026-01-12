"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

type MachineCardProps = {
  title: string;
  img: string;
  slug: string;
};

export default function MachineCard({
  title,
  img,
  slug,
}: MachineCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  /* ================= SCROLL REVEAL ================= */
  useEffect(() => {
    if (!cardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(cardRef.current!, {
        opacity: 0,
        y: 70,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, cardRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  /* ================= 3D TILT ================= */
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -8;
    const rotateY = ((x / rect.width) - 0.5) * 8;

    gsap.to(card, {
      rotateX,
      rotateY,
      scale: 1.04,
      transformPerspective: 1200,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  return (
    <Link
      href={`/machines/${slug}`}
      aria-label={`View details of ${title}`}
      className="block"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="
          group relative rounded-3xl overflow-hidden
          bg-[#0f1115]
          border border-white/10
          hover:border-blue-500/40
          shadow-xl hover:shadow-2xl
          transition-all duration-300
          cursor-pointer
        "
      >
        {/* ===== IMAGE ===== */}
        <div className="relative w-full h-[360px] overflow-hidden">
          <Image
            src={img}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="
              object-cover scale-105
              group-hover:scale-110
              transition-transform duration-700 ease-out
            "
            priority={false}
          />

          {/* IMAGE GRADIENT */}
          <div
            aria-hidden
            className="
              absolute inset-0
              bg-gradient-to-t from-black/80 via-black/40 to-transparent
            "
          />
        </div>

        {/* ===== CONTENT ===== */}
        <div className="relative z-10 p-6">
          <h3 className="text-lg font-semibold text-white leading-tight mb-3">
            {title}
          </h3>

          <span
            className="
              inline-flex items-center gap-2
              text-xs tracking-[0.3em] uppercase
              text-blue-400
            "
          >
            View Details
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>

        {/* ===== GLOW ON HOVER ===== */}
        <div
          aria-hidden
          className="
            absolute inset-0
            opacity-0 group-hover:opacity-100
            bg-[radial-gradient(80%_60%_at_50%_100%,rgba(59,130,246,0.25),transparent_70%)]
            transition-opacity duration-500
          "
        />
      </div>
    </Link>
  );
}
