import { useEffect, useRef } from "react";
import { data } from "../data";

function ExperienceCard({ job, index }) {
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
    <div ref={ref} className="fade-up relative pl-10 pb-14 last:pb-0" style={{ transitionDelay: `${index * 120}ms` }}>
      {/* Line */}
      <div className="absolute left-[7px] top-3 bottom-0 w-px bg-gradient-to-b from-sky-500 to-transparent" />
      {/* Dot */}
      <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 ring-4 ring-slate-900 shadow-lg shadow-sky-500/30" />

      <div className="glass rounded-2xl p-6 hover:border-sky-500/30 transition-all duration-300 hover:-translate-y-1">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-5">
          <div>
            <h3 className="text-xl font-bold text-white">{job.role}</h3>
            <p className="text-sky-400 font-medium mt-0.5">{job.company}</p>
          </div>
          <span className="inline-flex items-center text-xs bg-sky-500/10 text-sky-400 border border-sky-500/20 px-3 py-1.5 rounded-full whitespace-nowrap font-medium">
            {job.period}
          </span>
        </div>
        <ul className="space-y-2.5">
          {job.bullets.map((b, i) => (
            <li key={i} className="flex gap-3 text-gray-400 text-sm leading-relaxed">
              <span className="text-sky-400 mt-0.5 shrink-0">▸</span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-sky-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sky-500 text-sm font-semibold uppercase tracking-widest mb-2">Where I've worked</p>
          <h2 className="text-4xl font-extrabold text-white">Professional Experience</h2>
        </div>
        <div>
          {data.experience.map((job, i) => (
            <ExperienceCard key={job.company} job={job} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
