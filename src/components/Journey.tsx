"use client";

import { useJourneyCarousel } from "@/hooks/useJourneyCarousel";
import { Circle, Square, Triangle, Hexagon } from "lucide-react";

const chapters = [
  {
    num: "01",
    category: "EDUCATION",
    title: "Teknik Informatika",
    desc: "Saya sedang menempuh studi Teknik Informatika di Universitas Pamulang, dengan fokus pada fondasi pemrograman, algoritma, struktur data, basis data, serta pengembangan perangkat lunak dan pemecahan masalah dalam dunia teknologi informasi.",
    tags: ["UNIVERSITAS PAMULANG"],
    icon: Circle,
    cta: "EXPLORE PROJECTS",
  },
  {
    num: "02",
    category: "BUILDING WORK",
    title: "Personal Projects",
    desc: "Saya belajar dengan membangun sesuatu. Proyek pribadi memberi saya ruang untuk bereksperimen dengan berbagai ide, meningkatkan kemampuan pengembangan, dan mengubah konsep menjadi pengalaman digital nyata.",
    tags: ["BUILD", "LEARN", "IMPROVE"],
    icon: Square,
    cta: "EXPLORE PROJECTS",
  },
  {
    num: "03",
    category: "PROFESSIONAL",
    title: "Freelance Developer",
    desc: "Mengerjakan tugas pengembangan nyata membantu saya meningkatkan cara menghadapi masalah, menerapkan fitur, memperbaiki kendala, dan mengubah kebutuhan menjadi solusi yang berfungsi.",
    tags: ["WEB DEVELOPMENT", "CLIENT WORK", "PROBLEM SOLVING"],
    icon: Triangle,
  },
  {
    num: "04",
    category: "CREATIVE",
    title: "UI/UX & Visual Design",
    desc: "Saya senang mengeksplorasi UI/UX, komposisi visual, dan desain antarmuka. Saya suka mengubah ide menjadi pengalaman yang bersih dan intuitif, dengan desain serta fungsi yang saling mendukung.",
    tags: ["Figma", "UI/UX", "Visual Design", "After Effects", "Photoshop", "Motion"],
    icon: Hexagon,
  },
  {
    num: "05",
    category: "MOTION",
    title: "Creative Editing & Motion",
    desc: "Saya juga mengeksplorasi penyuntingan kreatif, motion, transisi, dan penceritaan visual. Hal ini memberi saya cara lain untuk bereksperimen dengan waktu, komposisi, dan interaksi.",
    tags: ["After Effects", "Photoshop", "Motion", "Visual Editing"],
    icon: Circle,
  },
  {
    num: "06",
    category: "EXPLORATION",
    title: "Editor",
    desc: "Saya mengeksplorasi dunia editing untuk menyusun video, visual, dan audio menjadi cerita yang menarik dengan memperhatikan ritme, detail, serta alur yang kuat.",
    tags: ["Video Editing", "Visual Editing", "Storytelling"],
    icon: Square,
  },
  {
    num: "07",
    category: "GROWTH",
    title: "Always Learning",
    desc: "Saya terus mengeksplorasi teknologi baru, teknik pengembangan, ide desain, dan alat kreatif. Belajar, bereksperimen, dan membangun sesuatu merupakan bagian yang selalu ada dalam perjalanan saya.",
    tags: ["LEARN", "EXPERIMENT", "BUILD"],
    icon: Triangle,
  },
];

export default function Journey() {
  const { activeIndex, isListMode, sectionRef } = useJourneyCarousel(chapters.length);

  return (
    <section
      ref={sectionRef}
      className={`bg-white px-4 sm:px-6 ${isListMode ? "" : "min-h-[350vh] sm:min-h-[450vh] md:min-h-[500vh]"}`}
    >
      <div className={`mx-auto max-w-6xl py-16 sm:py-20 ${isListMode ? "" : "sticky top-[-4rem] md:top-[-5rem] md:py-8"}`}>
        <div className="text-center mb-10 sm:mb-16 md:mb-8">
          <span className="soft-pill inline-block px-4 py-1.5 rounded-full text-xs tracking-wider mb-4">
            MY JOURNEY
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-4xl leading-tight font-extrabold mb-4">Beyond Code</h2>
          <p className="text-muted max-w-2xl mx-auto">
            Sekilas tentang hal-hal yang saya bangun, eksplorasi, dan terus pelajari di luar kode itu sendiri.
          </p>
        </div>

        <div className={`grid items-start gap-5 sm:gap-8 ${isListMode ? "" : "md:grid-cols-[1fr_auto]"}`}>
          {}
          <div className={isListMode ? "" : "relative h-[520px] sm:h-[540px] md:h-[500px]"}>
            {chapters.map((chapter, i) => {
              const Icon = chapter.icon;
              const offset = i - activeIndex;
              const isActive = i === activeIndex;

              return (
                <div
                  key={i}
                  className={`rounded-2xl border border-border bg-white p-5 shadow-lg sm:rounded-3xl sm:p-8 md:p-10 ${isListMode ? "mb-5 last:mb-0" : "absolute inset-0 transition-all duration-500 motion-reduce:transition-none"}`}
                  style={isListMode ? undefined : {
                    transform: `translateY(${offset * 20}px) scale(${1 - Math.abs(offset) * 0.03})`,
                    zIndex: chapters.length - Math.abs(offset),
                    opacity: isActive ? 1 : 0.5,
                  }}
                >
                  <div className="flex justify-between items-start mb-5 sm:mb-8">
                    <div>
                      <p className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-primary/25">
                        {chapter.num} <span className="text-xl sm:text-2xl">/ 07</span>
                      </p>
                      <p className="text-[10px] sm:text-xs tracking-[2px] sm:tracking-[3px] text-muted mt-2">CHAPTER {chapter.num}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] sm:text-xs tracking-[2px] sm:tracking-[3px] text-accent font-semibold">{chapter.category}</p>
                    </div>
                  </div>

                  <h3 className="text-3xl sm:text-5xl md:text-4xl font-extrabold mb-4 sm:mb-6 leading-tight">{chapter.title}</h3>
                  <p className="text-base text-muted leading-relaxed mb-6 sm:mb-8 max-w-xl">{chapter.desc}</p>

                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-2">
                      {chapter.tags.map((tag) => (
                        <span
                          key={tag}
                          className="soft-pill px-3 py-1 rounded-full text-[10px] tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {chapter.cta && (
                      <button className="text-xs tracking-[2px] font-semibold text-primary hover:text-accent transition-colors">
                        {chapter.cta} →
                      </button>
                    )}
                  </div>

                  {}
                  <div className="absolute top-6 right-6 sm:top-10 sm:right-10 opacity-10">
                    <Icon size={64} strokeWidth={1} className="sm:hidden" />
                    <Icon size={80} strokeWidth={1} className="hidden sm:block" />
                  </div>
                </div>
              );
            })}
          </div>

          {}
          <div className={isListMode ? "hidden" : "sticky top-32 pt-4 text-center md:pt-0 md:text-right"}>
            <p className="text-3xl font-extrabold">
              {String(activeIndex + 1).padStart(2, "0")}{" "}
              <span className="text-muted">/ 07</span>
            </p>
            <p className="text-xs tracking-[3px] text-muted mt-2">JOURNEY</p>
          </div>
        </div>
      </div>
    </section>
  );
}