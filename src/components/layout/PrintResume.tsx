import React from 'react';
import { EDUCATION_DATA } from '../../data/education.data';
import { EXPERIENCE_DATA } from '../../data/experience.data';
import { PROFILE_DATA } from '../../data/profile.data';
import { PROJECTS_DATA } from '../../data/projects.data';
import { SKILL_CATEGORIES, SKILLS_DATA } from '../../data/skills.data';

/**
 * Dedicated Print-Only ATS Single-Column Resume View.
 * Matches the emerald-accent 1-page master resume format when printed via `window.print()`.
 */
export const PrintResume: React.FC = () => {
  return (
    <div className="hidden print-only max-w-[7.5in] mx-auto px-4 py-2 text-[#111827] bg-white font-sans text-[10.5px] leading-[1.32]">
      {/* Centered Header */}
      <header className="text-center mb-3">
        <h1 className="text-[22px] font-bold tracking-tight text-[#0F7652]">
          {PROFILE_DATA.name}
        </h1>
        <p className="text-[11px] font-semibold text-[#374151] mt-0.5">
          Senior Software Engineer | Backend, Distributed Systems &amp; Full Stack
        </p>
        <p className="text-[9.5px] text-[#374151] mt-1">
          Suwanee, GA (Open to Remote US &amp; Relocation) | {PROFILE_DATA.contact.phone} |{' '}
          {PROFILE_DATA.contact.email.toLowerCase()}
        </p>
        <p className="text-[9.5px] text-[#0F7652] mt-0.5">
          {PROFILE_DATA.contact.linkedinHandle} | {PROFILE_DATA.contact.githubHandle} | hibrahi000.github.io
        </p>
      </header>

      {/* Summary */}
      <section className="mb-2.5">
        <h2 className="text-[11px] font-bold uppercase tracking-wide text-[#111827] border-b border-gray-300 pb-0.5 mb-1">
          Summary
        </h2>
        <p className="text-[#111827]">
          Senior Software Engineer with 6+ years of experience building high-scale backend APIs,
          Federated GraphQL platforms, and full-stack systems in TypeScript, Node.js, Java/Spring
          Boot, React, PostgreSQL, and AWS. Built platform standards adopted across 8+ teams at
          American Express and cut API latency by 70% at BAE Systems.
        </p>
      </section>

      {/* Technical Skills */}
      <section className="mb-2.5">
        <h2 className="text-[11px] font-bold uppercase tracking-wide text-[#111827] border-b border-gray-300 pb-0.5 mb-1">
          Technical Skills
        </h2>
        <div className="space-y-0.5">
          {SKILL_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
            const items = SKILLS_DATA.filter((s) => s.category === cat.id).map(
              (s) => s.name
            );
            return (
              <p key={cat.id}>
                <span className="font-bold text-[#111827]">{cat.label}: </span>
                <span className="text-[#374151]">{items.join(', ')}</span>
              </p>
            );
          })}
        </div>
      </section>

      {/* Work Experience */}
      <section className="mb-2.5">
        <h2 className="text-[11px] font-bold uppercase tracking-wide text-[#111827] border-b border-gray-300 pb-0.5 mb-1.5">
          Work Experience
        </h2>
        <div className="space-y-2">
          {EXPERIENCE_DATA.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline">
                <span>
                  <span className="font-bold text-[#0F7652]">{exp.role}</span>
                  <span className="text-[#4B5563]"> | </span>
                  <span className="font-bold text-[#111827]">{exp.company}</span>
                  <span className="text-[#4B5563]">, {exp.location}</span>
                </span>
                <span className="font-semibold text-[#4B5563] text-[9.5px]">{exp.period}</span>
              </div>
              <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-[#111827]">
                {exp.bullets.map((b, idx) => (
                  <li key={idx}>{b.description}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Projects */}
      <section className="mb-2.5">
        <h2 className="text-[11px] font-bold uppercase tracking-wide text-[#111827] border-b border-gray-300 pb-0.5 mb-1.5">
          Selected Projects
        </h2>
        <div className="space-y-1.5">
          {PROJECTS_DATA.map((proj) => (
            <div key={proj.id}>
              <div className="flex justify-between items-baseline">
                <span>
                  <span className="font-bold text-[#0F7652]">{proj.title}</span>
                  <span className="text-[#4B5563]"> | </span>
                  <span className="text-[#0F7652] text-[9.5px]">
                    {proj.repositoryUrl.replace(/^https?:\/\//, '')}
                  </span>
                </span>
                <span className="font-semibold text-[#4B5563] text-[9.5px]">
                  {proj.status.split('•')[0].trim()}
                </span>
              </div>
              <ul className="list-disc pl-4 mt-0.5 text-[#111827]">
                <li>{proj.summary}</li>
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section>
        <h2 className="text-[11px] font-bold uppercase tracking-wide text-[#111827] border-b border-gray-300 pb-0.5 mb-1">
          Education
        </h2>
        {EDUCATION_DATA.map((edu) => (
          <div key={edu.institution} className="flex justify-between items-baseline">
            <div>
              <span className="font-bold text-[#0F7652]">
                {edu.degree} ({edu.honors})
              </span>
              <span className="text-[#4B5563]"> | </span>
              <span className="font-bold text-[#111827]">{edu.institution}</span>
            </div>
            <span className="text-[#4B5563] text-[9.5px]">{edu.location}</span>
          </div>
        ))}
      </section>
    </div>
  );
};
