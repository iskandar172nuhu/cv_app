import { data } from "../data";
import profilePic from "../assets/profile_pic.png";
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiMapPin } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-slate-950">
      {/* Gradient orbs */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-sky-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-900/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16">

          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-medium px-4 py-2 rounded-full mb-6 tracking-widest uppercase">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Available for opportunities
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-4 tracking-tight">
              {data.name.split(" ")[0]}{" "}
              <span className="gradient-text">{data.name.split(" ")[1]}</span>
            </h1>

            <h2 className="text-xl md:text-2xl font-light text-gray-400 mb-6 tracking-wide">
              {data.title}
            </h2>

            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              {data.summary}
            </p>

            {/* Contact chips */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 text-sm text-gray-400 mb-10">
              <a href={`mailto:${data.email}`} className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-2 rounded-lg transition-colors">
                <FiMail className="text-sky-400" /> {data.email}
              </a>
              <span className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-2 rounded-lg">
                <FiMapPin className="text-sky-400" /> {data.location}
              </span>
              <a href={data.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-2 rounded-lg transition-colors">
                <FiLinkedin className="text-sky-400" /> LinkedIn
              </a>
              <a href={data.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-2 rounded-lg transition-colors">
                <FiGithub className="text-sky-400" /> GitHub
              </a>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a href="#experience" className="px-7 py-3 bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-semibold rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-sky-500/30">
                View Experience
              </a>
              <a href={`mailto:${data.email}`} className="px-7 py-3 border border-white/20 text-white rounded-full hover:bg-white/10 transition-colors font-medium">
                Get in Touch
              </a>
            </div>
          </div>

          {/* Profile photo */}
          <div className="relative shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-500 to-indigo-500 rounded-full blur-2xl opacity-30 scale-110" />
            <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden ring-4 ring-white/10 shadow-2xl">
              <img src={profilePic} alt={data.name} className="w-full h-full object-cover" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
              DevOps Engineer
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-600 animate-bounce">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
