import { useEffect, useRef } from "react";
import { data } from "../data";

const icons = {
  "Cloud Platforms": "☁️",
  "Infrastructure as Code": "📦",
  "Containers & Orchestration": "🐳",
  "CI/CD & Automation": "⚙️",
  "Monitoring & Observability": "📊",
  "Networking": "🌐",
  "Security": "🔒",
  "Operating Systems": "🖥️",
};

export default function Skills() {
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
    <section id="skills" className="py-28 px-6 bg-gray-50">
      <div ref={ref} className="fade-up max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sky-500 text-sm font-semibold uppercase tracking-widest mb-2">What I work with</p>
          <h2 className="text-4xl font-extrabold text-gray-900">Core Technical Skills</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.skills.map((skill) => (
            <div
              key={skill.category}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{icons[skill.category]}</span>
                <h3 className="text-sm font-bold text-gray-800 leading-tight">{skill.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span key={item} className="text-xs bg-sky-50 text-sky-700 border border-sky-100 px-2.5 py-1 rounded-full font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
