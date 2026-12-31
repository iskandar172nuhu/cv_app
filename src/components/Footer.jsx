import { data } from "../data";
import { FiLinkedin, FiGithub, FiMail } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/5">
      {/* CTA band */}
      <div className="py-20 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-sky-600/10 via-indigo-600/10 to-sky-600/10 pointer-events-none" />
        <p className="text-sky-400 text-sm font-semibold uppercase tracking-widest mb-3">Let's work together</p>
        <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-6">Open to new opportunities</h3>
        <a
          href={`mailto:${data.email}`}
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-semibold rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-sky-500/30 text-sm"
        >
          <FiMail /> {data.email}
        </a>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-6 px-6 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-6xl mx-auto">
        <p className="text-gray-600 text-sm">© {new Date().getFullYear()} {data.name}</p>
        <div className="flex gap-5">
          <a href={data.linkedin} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-sky-400 transition-colors">
            <FiLinkedin size={18} />
          </a>
          <a href={data.github} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-sky-400 transition-colors">
            <FiGithub size={18} />
          </a>
          <a href={`mailto:${data.email}`} className="text-gray-600 hover:text-sky-400 transition-colors">
            <FiMail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
