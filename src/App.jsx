import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Layers,
  Mail,
  MapPin,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { siteConfig } from "./data/siteConfig";

export default function App() {
  const [copied, setCopied] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);
  const [isMessageOpen, setIsMessageOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sentSuccess, setSentSuccess] = useState(false);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(siteConfig.projects.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return siteConfig.projects;
    return siteConfig.projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(siteConfig.profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    setSentSuccess(true);
    setTimeout(() => {
      setSentSuccess(false);
      setIsMessageOpen(false);
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 p-4 md:p-8 flex items-center justify-center selection:bg-indigo-500 selection:text-white">
      <div className="max-w-5xl w-full space-y-4">
        {/* TOP BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* MAIN PROFILE CARD */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:col-span-2 md:row-span-2 bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:border-zinc-700 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-6">
                <img
                  src={siteConfig.profile.avatar}
                  alt={siteConfig.profile.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-zinc-700"
                />
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {siteConfig.profile.status}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
                {siteConfig.profile.name}
              </h1>
              <p className="text-indigo-400 font-medium mb-4">
                {siteConfig.profile.role}
              </p>
              <p className="text-zinc-400 leading-relaxed">
                {siteConfig.profile.bio}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800/80 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex items-center gap-2 bg-white text-black hover:bg-zinc-200 font-medium px-4 py-2.5 rounded-xl text-sm transition-all active:scale-95 cursor-pointer"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                {copied ? "Copied!" : "Copy email"}
              </button>

              <button
                type="button"
                onClick={() => setIsMessageOpen(true)}
                className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white font-medium px-4 py-2.5 rounded-xl text-sm transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                Send a note
              </button>
            </div>
          </motion.div>

          {/* LOCATION CARD */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-6 flex flex-col justify-between hover:border-zinc-700 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="mt-4">
              <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">
                Based in
              </p>
              <p className="text-lg font-semibold text-white mt-1">
                {siteConfig.profile.location}
              </p>
            </div>
          </motion.div>

          {/* TECH STACK CARD */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className="bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-6 flex flex-col justify-between hover:border-zinc-700 transition-colors"
          >
            <div className="flex items-center gap-2 text-zinc-400 mb-3">
              <Code2 className="w-4 h-4 text-indigo-400" />
              <span className="text-xs uppercase tracking-wider font-semibold">
                Stack
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {siteConfig.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 bg-zinc-800/80 text-zinc-300 rounded-lg text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* SOCIAL LINKS CARD */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-6 flex flex-col justify-between hover:border-zinc-700 transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">
                Around the web
              </span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group p-3 rounded-2xl bg-zinc-800/40 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 transition-all flex items-center justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">
                      {social.name}
                    </p>
                    <p className="text-xs text-zinc-500 truncate">
                      {social.handle}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* PROJECTS SECTION WITH INTERACTIVE FILTER */}
        <section className="bg-zinc-900/40 border border-zinc-800/80 rounded-3xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-lg font-bold text-white">Selected work</h2>
              <p className="text-xs text-zinc-400">
                Click any card to inspect details & links
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? "bg-indigo-500 text-white"
                        : "bg-zinc-800/80 text-zinc-400 hover:text-white hover:bg-zinc-800"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveProject(project)}
                className="text-left group bg-gradient-to-br from-zinc-900/95 to-zinc-900/50 border border-zinc-800/80 hover:border-indigo-500/50 rounded-2xl p-5 flex flex-col justify-between transition-all cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                      <Layers className="w-3.5 h-3.5" />
                      {project.category}
                    </span>
                    <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-indigo-400 transition-colors" />
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-400 mt-1">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-zinc-800/70 flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-zinc-800/80 text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* PROJECT DETAILS MODAL */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    {activeProject.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-3">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close modal"
                  className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-zinc-300 text-sm leading-relaxed">
                {activeProject.details}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {activeProject.stack.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-black hover:bg-zinc-200 font-medium px-4 py-2.5 rounded-xl text-sm transition-colors"
                >
                  Live preview
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white font-medium px-4 py-2.5 rounded-xl text-sm transition-colors"
                >
                  Source / info
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MESSAGE MODAL */}
      <AnimatePresence>
        {isMessageOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMessageOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Send a note</h3>
                <button
                  type="button"
                  onClick={() => setIsMessageOpen(false)}
                  aria-label="Close message modal"
                  className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {sentSuccess ? (
                <div className="py-8 text-center space-y-2">
                  <div className="w-11 h-11 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <p className="font-semibold text-white">Note sent!</p>
                  <p className="text-xs text-zinc-400">
                    Demo confirmation — hook this form to Formspree or your API.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSendMessage} className="space-y-3">
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">
                      Your name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Sam Taylor"
                      className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="sam@example.com"
                      className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Hey Alex, let's build something cool..."
                      className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${siteConfig.profile.email}`}
                      className="text-xs text-zinc-400 hover:text-white underline"
                    >
                      Or open mail app
                    </a>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-white text-black hover:bg-zinc-200 font-medium px-4 py-2 rounded-xl text-sm transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Send
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}