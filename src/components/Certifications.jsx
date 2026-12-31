import { useEffect, useRef } from "react";
import { data } from "../data";

export default function Certifications() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && entry.target.classList.add("visible"),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="certifications" className="py-28 px-6 bg-white">
      <div ref={ref} className="fade-up max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sky-500 text-sm font-semibold uppercase tracking-widest mb-2">Credentials</p>
          <h2 className="text-4xl font-extrabold text-gray-900">Certifications</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {data.certifications.map((cert) => (
            <div
              key={cert.name}
              className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-all duration-300 shadow-xl group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="text-5xl relative z-10">{cert.icon}</span>
              <p className="text-white font-semibold text-sm leading-snug relative z-10">{cert.name}</p>
              <div className="w-8 h-0.5 bg-gradient-to-r from-sky-400 to-indigo-400 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
