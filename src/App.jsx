// src/App.jsx
import { useEffect, useState } from "react";
import {
  // BrowserRouter as Router,
  HashRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";

// --- Komponen Navigasi Utama ---
const Navbar = () => {
  const navClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg font-medium transition-all duration-300 ${isActive ? "bg-teal-500/20 text-teal-300 border border-teal-500/30" : "text-slate-400 hover:text-white hover:bg-white/5"}`;

  return (
    <nav className="flex justify-center gap-2 md:gap-6 p-4 mb-8 border-b border-white/10 bg-black/20 backdrop-blur-md rounded-2xl">
      <NavLink to="/" className={navClass}>
        Profile
      </NavLink>
      <NavLink to="/background" className={navClass}>
        Background
      </NavLink>
      <NavLink to="/projects" className={navClass}>
        Projects
      </NavLink>
    </nav>
  );
};

// --- Halaman 1: Profile (Summary) ---
const ProfilePage = ({ data }) => (
  <div className="space-y-8 animate-fade-in">
    <Helmet>
      <title>{data.name} | Portfolio</title>
      <meta name="description" content={data.summary} />
      <meta property="og:title" content={`${data.name} - Portfolio`} />
      <meta
        property="og:description"
        content="Explore my projects and professional background."
      />
    </Helmet>

    <header className="bg-gradient-to-r from-emerald-600/20 to-teal-800/20 border border-teal-500/20 p-8 md:p-12 rounded-3xl text-center md:text-left">
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
        {data.name}
      </h1>
      <h2 className="text-xl md:text-3xl font-light mt-3 text-teal-300">
        {data.title}
      </h2>

      <div className="mt-8 flex flex-wrap gap-3 justify-center md:justify-start text-sm font-medium">
        <span className="bg-black/30 border border-white/10 px-4 py-2 rounded-full">
          {data.contact.location}
        </span>
        <span className="bg-black/30 border border-white/10 px-4 py-2 rounded-full">
          {data.contact.email}
        </span>
        <a
          href={data.contact.linkedin}
          target="_blank"
          rel="noreferrer"
          className="bg-blue-600/30 hover:bg-blue-600/50 border border-blue-500/30 transition px-4 py-2 rounded-full text-blue-200"
        >
          LinkedIn Profile
        </a>
        {data.contact.github && (
          <a
            href={data.contact.github}
            target="_blank"
            rel="noreferrer"
            className="bg-gray-600/30 hover:bg-gray-600/50 border border-gray-500/30 transition px-4 py-2 rounded-full text-gray-200"
          >
            Github Profile
          </a>
        )}
      </div>
    </header>

    <section className="bg-white/5 p-8 rounded-3xl border border-white/10">
      <h3 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6">
        Professional Summary
      </h3>
      <p className="leading-relaxed text-lg text-slate-300">{data.summary}</p>
    </section>
  </div>
);

// --- Halaman 2: Background ---
const BackgroundPage = ({ data }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
    <Helmet>
      <title>Background & Skills | {data.name}</title>
      <meta
        name="description"
        content="Education, history, skills, publications, and languages."
      />
    </Helmet>

    {/* Education */}
    <section className="bg-white/5 p-8 rounded-3xl border border-white/10">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        Education
      </h3>
      <div className="space-y-6">
        {data.education.map((edu, idx) => (
          <div key={idx} className="border-l-2 border-teal-500 pl-4">
            <h4 className="text-lg font-semibold text-white">{edu.school}</h4>
            <p className="text-teal-400 font-medium mt-1">{edu.degree}</p>
            <p className="text-sm text-slate-500 mt-1">
              {edu.year} {edu.gpa && `| GPA: ${edu.gpa}`}
            </p>
          </div>
        ))}
      </div>
    </section>

    {/* Skills */}
    <section className="bg-white/5 p-8 rounded-3xl border border-white/10">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        Skills
      </h3>

      {/* Hard Skills */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wider">
          Technical / Hard Skills
        </h4>
        <div className="flex flex-wrap gap-3">
          {data.skills.hardSkills.map((skill, idx) => (
            <span
              key={`hard-${idx}`}
              className="px-4 py-2 bg-slate-800/50 text-teal-200 rounded-xl text-sm border border-teal-500/20 hover:border-teal-400/60 transition"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Soft Skills */}
      <div>
        <h4 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wider">
          Soft Skills
        </h4>
        <div className="flex flex-wrap gap-3">
          {data.skills.softSkills.map((skill, idx) => (
            <span
              key={`soft-${idx}`}
              className="px-4 py-2 bg-slate-800/30 text-emerald-200 rounded-xl text-sm border border-emerald-500/20 hover:border-emerald-400/60 transition"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>

    {/* Publications */}
    <section className="bg-white/5 p-8 rounded-3xl border border-white/10 md:col-span-2">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        Publications
      </h3>
      <div className="space-y-6">
        {data.publications.map((pub, idx) => (
          <div
            key={idx}
            className="bg-black/20 p-5 rounded-2xl border border-white/5"
          >
            <h4 className="text-md font-semibold text-slate-200">
              "{pub.title}"
            </h4>
            <p className="text-teal-500/80 text-sm mt-2">
              {pub.publisher} — {pub.year}
            </p>
          </div>
        ))}
      </div>
    </section>

    {/* Languages */}
    <section className="bg-white/5 p-8 rounded-3xl border border-white/10 md:col-span-2">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        Languages
      </h3>
      <div className="flex flex-wrap gap-4">
        {data.languages.map((lang, idx) => (
          <div
            key={idx}
            className="bg-slate-800/50 px-6 py-3 rounded-xl border border-white/10 flex flex-col"
          >
            <span className="text-white font-semibold">{lang.name}</span>
            <span className="text-slate-400 text-sm">{lang.level}</span>
          </div>
        ))}
      </div>
    </section>
  </div>
);

// --- Halaman 3: Projects / Experience ---
const ProjectsPage = ({ data }) => (
  <div className="space-y-16 animate-fade-in">
    <Helmet>
      <title>Experience & Projects | {data.name}</title>
      <meta
        name="description"
        content="Professional experience and software engineering projects of Achmad Rizal."
      />
    </Helmet>

    {/* SEKSI 1: PROFESSIONAL EXPERIENCE (TIMELINE LAYOUT) */}
    <section className="bg-white/5 p-6 md:p-10 rounded-3xl border border-white/10 shadow-2xl">
      <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 flex items-center gap-3">
        Professional Experience
      </h3>
      <p className="text-slate-400 text-sm mb-10">Riwayat karir dan pengalaman profesional di industri software.</p>
      
      <div className="relative border-l-2 border-teal-500/30 ml-3 md:ml-4 space-y-10">
        {data.experience.map((exp, idx) => (
          <div key={`exp-${idx}`} className="relative pl-8 md:pl-10 group">
            {/* Node Titik */}
            <div className="absolute w-4 h-4 bg-teal-500 rounded-full -left-[9px] top-1.5 ring-4 ring-[#0a0f16] group-hover:bg-teal-400 group-hover:shadow-[0_0_12px_rgba(45,212,191,0.8)] transition-all duration-300"></div>

            {/* Card Content */}
            <div className="bg-black/20 p-6 rounded-2xl border border-white/5 group-hover:border-teal-500/30 group-hover:bg-black/40 transition-all duration-300 shadow-lg">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
                <div>
                  <h4 className="text-lg md:text-xl font-bold text-white group-hover:text-teal-300 transition-colors">
                    {exp.role}
                  </h4>
                  <p className="text-teal-400 font-medium text-sm mt-0.5">{exp.company}</p>
                </div>
                <span className="inline-flex items-center px-3 py-1 bg-teal-900/40 text-teal-200 text-xs font-medium rounded-lg border border-teal-500/20 whitespace-nowrap self-start">
                  {exp.date}
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-3">
                {exp.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* SEKSI 2: FEATURED PROJECTS (GRID CARDS LAYOUT) */}
    <section className="bg-white/5 p-6 md:p-10 rounded-3xl border border-white/10 shadow-2xl">
      <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 flex items-center gap-3">
        Technical Projects
      </h3>
      <p className="text-slate-400 text-sm mb-8">Daftar proyek aplikasi, riset akademik, dan platform yang pernah dikembangkan.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.projects.map((project, idx) => (
          <div 
            key={`project-${idx}`} 
            className="group bg-black/30 p-6 md:p-8 rounded-2xl border border-white/5 hover:border-emerald-500/40 hover:bg-black/50 transition-all duration-300 flex flex-col justify-between shadow-md hover:-translate-y-1"
          >
            <div>
              <div className="flex justify-between items-start gap-4 mb-4">
                <h4 className="text-lg md:text-xl font-bold text-white group-hover:text-emerald-300 transition-colors line-clamp-2">
                  {project.title}
                </h4>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-3">
                {project.desc}
              </p>
              {project.link && (
                <div className="mt-3 pt-3 border-t border-white/5">
                  <a href={project.link} target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-emerald-300 text-sm underline underline-offset-2 flex items-center gap-1 break-all">
                    🔗 {project.link}
                  </a>
                </div>
              )}
            </div>
            
            <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">Timeline Project:</span>
              <span className="text-xs px-2.5 py-1 bg-slate-800 text-emerald-300 rounded-md border border-emerald-500/10">
                {project.date}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

// --- Main App Component ---
export default function App() {
  const [cvData, setCvData] = useState(null);

  useEffect(() => {
    fetch("https://capable-jelly-4fa1aa.netlify.app/api/cv")
      .then((res) => res.json())
      .then((data) => setCvData(data))
      .catch((err) => console.error("Error fetching CV:", err));
  }, []);

  if (!cvData)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-teal-400 text-xl font-medium animate-pulse">
        Memuat Portofolio...
      </div>
    );

  return (
    <HelmetProvider>
      <Router>
        <div className="min-h-screen bg-[#0a0f16] text-slate-300 font-sans p-4 md:p-10 selection:bg-teal-500/30">
          <div className="max-w-5xl mx-auto">
            <Navbar />
            <main className="mt-4">
              <Routes>
                <Route path="/" element={<ProfilePage data={cvData} />} />
                <Route
                  path="/background"
                  element={<BackgroundPage data={cvData} />}
                />
                <Route
                  path="/projects"
                  element={<ProjectsPage data={cvData} />}
                />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </HelmetProvider>
  );
}
