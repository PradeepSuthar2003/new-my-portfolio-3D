'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Briefcase,
  Code2,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useWorldStore } from '@/store/worldStore';
import { resumeData } from '@/data/resume';

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export function InformationPanel() {
  const activeTarget = useWorldStore((s) => s.activeTarget);
  const closeActiveTarget = useWorldStore((s) => s.closeActiveTarget);
  const setShowResumeSheet = useWorldStore((s) => s.setShowResumeSheet);

  const renderContent = () => {
    if (!activeTarget) return null;

    switch (activeTarget.type) {
      case 'about': {
        const p = resumeData.personal;
        return (
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
                <User className="h-7 w-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{p.name}</h2>
                <p className="text-sm font-medium text-emerald-300">
                  {p.title} • {p.yearsOfExperience} Years Experience
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-rose-400" />
                  {p.location}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-slate-200">
              {p.summary}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <a
                href={`mailto:${p.email}`}
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-slate-200 transition hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                <span className="truncate">{p.email}</span>
              </a>
              <a
                href={`tel:${p.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-slate-200 transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-emerald-400" />
                <span>{p.phone}</span>
              </a>
              <a
                href={p.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-slate-200 transition hover:bg-white/10"
              >
                <span className="flex items-center gap-2.5">
                  <LinkedinIcon className="h-4 w-4 text-blue-400" />
                  LinkedIn Profile
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
              </a>
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-slate-200 transition hover:bg-white/10"
              >
                <span className="flex items-center gap-2.5">
                  <GithubIcon className="h-4 w-4 text-slate-200" />
                  GitHub Profile
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
              </a>
            </div>
          </div>
        );
      }

      case 'experience': {
        const exp =
          resumeData.experience.find((e) => e.id === activeTarget.itemId) ||
          resumeData.experience[0];
        return (
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ring-1 ring-white/20"
                style={{ backgroundColor: `${exp.color}25`, color: exp.color }}
              >
                <Briefcase className="h-7 w-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{exp.role}</h2>
                <p className="text-sm font-semibold text-indigo-300">
                  {exp.company} • {exp.location}
                </p>
                <p className="mt-1 text-xs text-slate-300">{exp.duration}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-indigo-400/20 bg-indigo-500/10 p-4">
              <div className="text-xs font-semibold tracking-wider text-indigo-300 uppercase">
                Key Initiative
              </div>
              <div className="mt-1 text-base font-bold text-white">
                {exp.project}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-sky-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Responsibilities &amp; Contributions
              </h3>
              <ul className="space-y-2.5">
                {exp.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3 text-sm leading-relaxed text-slate-200"
                  >
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: exp.color }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      }

      case 'skill': {
        const cat =
          resumeData.skills.find((s) => s.id === activeTarget.itemId) ||
          resumeData.skills[0];
        return (
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ring-1 ring-white/20"
                style={{ backgroundColor: `${cat.color}25`, color: cat.color }}
              >
                <Code2 className="h-7 w-7" />
              </div>
              <div>
                <div className="text-xs font-semibold tracking-wider text-emerald-300 uppercase">
                  Skills Forest
                </div>
                <h2 className="text-2xl font-bold text-white">{cat.category}</h2>
                <p className="mt-1 text-sm text-slate-300">{cat.description}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-xl border px-3.5 py-2 text-sm font-semibold text-white shadow-sm"
                  style={{
                    borderColor: `${cat.color}55`,
                    backgroundColor: `${cat.color}22`,
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        );
      }

      case 'project': {
        const proj =
          resumeData.projects.find((p) => p.id === activeTarget.itemId) ||
          resumeData.projects[0];
        return (
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ring-1 ring-white/20"
                style={{ backgroundColor: `${proj.color}25`, color: proj.color }}
              >
                <Rocket className="h-7 w-7" />
              </div>
              <div>
                <div className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
                  {proj.context}
                </div>
                <h2 className="text-2xl font-bold text-white">{proj.name}</h2>
              </div>
            </div>

            <p className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-slate-200">
              {proj.description}
            </p>

            <div>
              <h3 className="mb-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {proj.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                My Contributions
              </h3>
              <ul className="space-y-2">
                {proj.contributions.map((c, i) => (
                  <li
                    key={i}
                    className="flex gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-slate-200"
                  >
                    <Sparkles
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: proj.color }}
                    />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      }

      case 'education': {
        const edu =
          resumeData.education.find((e) => e.id === activeTarget.itemId) ||
          resumeData.education[0];
        return (
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/30">
                <GraduationCap className="h-7 w-7" />
              </div>
              <div>
                <div className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
                  {edu.level} Degree
                </div>
                <h2 className="text-2xl font-bold text-white">{edu.degree}</h2>
                <p className="mt-1 text-sm font-medium text-slate-200">
                  {edu.institution}
                </p>
              </div>
            </div>

            <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm sm:grid-cols-2">
              <div>
                <div className="text-xs text-slate-400">University / Board</div>
                <div className="mt-0.5 font-semibold text-white">{edu.board}</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Duration</div>
                <div className="mt-0.5 font-semibold text-amber-200">
                  {edu.duration}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'achievement': {
        return (
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-purple-500/20 text-purple-300 ring-1 ring-purple-400/30">
                <Award className="h-7 w-7" />
              </div>
              <div>
                <div className="text-xs font-semibold tracking-wider text-purple-300 uppercase">
                  Achievement Castle
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Milestones &amp; Continuous Learning
                </h2>
              </div>
            </div>

            <div className="space-y-3">
              {resumeData.achievements.map((ach) => (
                <div
                  key={ach.id}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-purple-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-purple-200">
                      {ach.category}
                    </span>
                    <span className="text-xs text-slate-400">{ach.subtitle}</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-white">
                    {ach.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    {ach.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'contact': {
        const p = resumeData.personal;
        return (
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/30">
                <Mail className="h-7 w-7" />
              </div>
              <div>
                <div className="text-xs font-semibold tracking-wider text-rose-300 uppercase">
                  Contact Island
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Let&apos;s Connect
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  Reach out for software development opportunities or
                  collaborations.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={`mailto:${p.email}`}
                className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 p-3.5 text-sm text-white transition hover:bg-white/10"
              >
                <Mail className="h-5 w-5 text-sky-400" />
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-400">Email</div>
                  <div className="truncate font-medium">{p.email}</div>
                </div>
              </a>

              <a
                href={`tel:${p.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 p-3.5 text-sm text-white transition hover:bg-white/10"
              >
                <Phone className="h-5 w-5 text-emerald-400" />
                <div>
                  <div className="text-[11px] text-slate-400">Phone</div>
                  <div className="font-medium">{p.phone}</div>
                </div>
              </a>

              <a
                href={p.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 p-3.5 text-sm text-white transition hover:bg-white/10"
              >
                <span className="flex items-center gap-3">
                  <LinkedinIcon className="h-5 w-5 text-blue-400" />
                  <span className="font-medium">LinkedIn</span>
                </span>
                <ExternalLink className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 p-3.5 text-sm text-white transition hover:bg-white/10"
              >
                <span className="flex items-center gap-3">
                  <GithubIcon className="h-5 w-5 text-slate-200" />
                  <span className="font-medium">GitHub</span>
                </span>
                <ExternalLink className="h-4 w-4 text-slate-400" />
              </a>
            </div>

            <button
              onClick={() => {
                closeActiveTarget();
                setShowResumeSheet(true);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-indigo-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
            >
              <Download className="h-4 w-4" />
              View &amp; Download Resume
            </button>
          </div>
        );
      }
    }
  };

  return (
    <AnimatePresence>
      {activeTarget && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeActiveTarget}
          className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/20 bg-slate-900/90 p-6 text-white shadow-2xl backdrop-blur-2xl"
          >
            <button
              onClick={closeActiveTarget}
              aria-label="Close panel"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {renderContent()}

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-400">
              <span>Press ESC to return to world</span>
              <button
                onClick={closeActiveTarget}
                className="font-semibold text-sky-300 hover:text-sky-200"
              >
                Continue Exploring →
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
