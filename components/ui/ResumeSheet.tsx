'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import { resumeData } from '@/data/resume';
import { useWorldStore } from '@/store/worldStore';

export function ResumeSheet() {
  const showResumeSheet = useWorldStore((s) => s.showResumeSheet);
  const setShowResumeSheet = useWorldStore((s) => s.setShowResumeSheet);

  const handleDownloadHtml = () => {
    const p = resumeData.personal;
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${p.name} - Resume</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 820px; margin: 32px auto; padding: 0 20px; color: #0f172a; line-height: 1.5; }
    h1 { margin: 0; font-size: 28px; }
    .meta { color: #475569; font-size: 13px; margin-top: 4px; }
    h2 { font-size: 15px; text-transform: uppercase; letter-spacing: 0.06em; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 4px; margin-top: 22px; }
    .role { display: flex; justify-content: space-between; font-weight: 700; margin-top: 12px; }
    .sub { color: #475569; font-size: 13px; }
    ul { margin: 6px 0 12px 18px; padding: 0; }
    li { margin-bottom: 4px; font-size: 14px; }
  </style>
</head>
<body>
  <h1>${p.name}</h1>
  <div class="meta">${p.title} • ${p.location} • ${p.email} • ${p.phone}<br/>LinkedIn: ${p.linkedin} • GitHub: ${p.github}</div>
  <h2>Summary</h2>
  <p>${p.summary}</p>
  <h2>Professional Experience</h2>
  ${resumeData.experience
    .map(
      (e) => `
    <div class="role"><span>${e.role} | ${e.company}</span><span>${e.duration}</span></div>
    <div class="sub">${e.project} • Stack: ${e.stack.join(', ')} • ${e.location}</div>
    <ul>${e.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>`
    )
    .join('')}
  <h2>Education</h2>
  ${resumeData.education
    .map(
      (ed) => `
    <div class="role"><span>${ed.degree}</span><span>${ed.duration}</span></div>
    <div class="sub">${ed.institution} (${ed.board})</div>`
    )
    .join('')}
  <h2>Technical Skills</h2>
  <ul>
    ${resumeData.skills
      .map((s) => `<li><strong>${s.category}:</strong> ${s.skills.join(', ')}</li>`)
      .join('')}
  </ul>
  <h2>Continuous Learning</h2>
  <ul><li>Enterprise AI Platforms and Generative AI</li></ul>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Pradeep_Suthar_Resume.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const p = resumeData.personal;

  return (
    <AnimatePresence>
      {showResumeSheet && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowResumeSheet(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ y: 20, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 12, opacity: 0, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/20 bg-white p-6 text-slate-900 shadow-2xl sm:p-8"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {p.name}
                </h2>
                <p className="text-sm font-medium text-indigo-600">
                  {p.title} • {p.location}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-200"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Resume
                </button>
                <button
                  onClick={() => setShowResumeSheet(false)}
                  aria-label="Close resume"
                  className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-5 text-sm">
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                <span>{p.email}</span>
                <span>{p.phone}</span>
                <a
                  href={p.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 underline"
                >
                  LinkedIn
                </a>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 underline"
                >
                  GitHub
                </a>
              </div>

              <section>
                <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-500 uppercase">
                  Summary
                </h3>
                <p className="mt-2 leading-relaxed text-slate-700">
                  {p.summary}
                </p>
              </section>

              <section>
                <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-500 uppercase">
                  Professional Experience
                </h3>
                <div className="mt-3 space-y-4">
                  {resumeData.experience.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="font-bold text-slate-900">
                          {exp.role} | {exp.company}
                        </div>
                        <div className="text-xs font-medium text-slate-500">
                          {exp.duration} • {exp.location}
                        </div>
                      </div>
                      <div className="text-xs font-semibold text-indigo-600">
                        {exp.project} ({exp.stack.join(', ')})
                      </div>
                      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-700">
                        {exp.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-500 uppercase">
                  Education
                </h3>
                <div className="mt-2 space-y-2">
                  {resumeData.education.map((ed) => (
                    <div
                      key={ed.id}
                      className="flex flex-wrap items-baseline justify-between gap-2"
                    >
                      <div>
                        <span className="font-bold text-slate-900">
                          {ed.degree}
                        </span>{' '}
                        <span className="text-slate-600">
                          — {ed.institution} ({ed.board})
                        </span>
                      </div>
                      <span className="text-xs text-slate-500">
                        {ed.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-500 uppercase">
                  Technical Skills
                </h3>
                <div className="mt-2 space-y-1 text-slate-700">
                  {resumeData.skills.map((cat) => (
                    <div key={cat.id}>
                      <strong className="text-slate-900">{cat.category}:</strong>{' '}
                      {cat.skills.join(', ')}
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="border-b border-slate-200 pb-1 text-xs font-bold tracking-wider text-slate-500 uppercase">
                  Continuous Learning
                </h3>
                <p className="mt-1.5 text-slate-700">
                  Enterprise AI Platforms and Generative AI
                </p>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
