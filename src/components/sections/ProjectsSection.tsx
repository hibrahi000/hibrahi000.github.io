import React from 'react';
import { CheckCircle2, ExternalLink, Github } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/projects.data';
import { Badge } from '../ui/Badge';
import { BentoCard } from '../ui/BentoCard';
import { Button } from '../ui/Button';
import { SectionHeader } from '../ui/SectionHeader';

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="py-20 border-t border-white/[0.07] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="03 • Featured Systems & Product Engineering"
          title="Featured Systems & Architectures"
          subtitle="Engineered full-stack and distributed backend systems showcasing real-world domain modeling, type-safe API services, financial math, and database design."
        />

        <div className="space-y-8">
          {PROJECTS_DATA.map((project) => (
            <BentoCard key={project.id} accentGlow="azure" className="p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/[0.08]">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge variant="azure" dot>
                      {project.status}
                    </Badge>
                    <Badge variant="neutral" mono>
                      {project.category}
                    </Badge>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm font-mono text-apple-azure">
                    {project.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Button
                    href={project.repositoryUrl}
                    external
                    variant="primary"
                    size="md"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>

              <p className="mt-6 text-sm sm:text-base text-apple-gray-300 leading-relaxed">
                {project.summary}
              </p>

              {/* 3 Key Architectural Pillars */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                {project.highlights.map((item) => (
                  <div
                    key={item.anchor}
                    className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07]"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-white mb-1.5">
                      <CheckCircle2 className="w-4 h-4 text-apple-azure shrink-0" />
                      <span>{item.anchor}</span>
                    </div>
                    <p className="text-xs text-apple-gray-400 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Project Tech Stack Pills */}
              <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-apple-gray-400 mr-1">
                  System Stack:
                </span>
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.05] text-apple-gray-200 border border-white/[0.08]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </BentoCard>
          ))}
        </div>
      </div>
    </section>
  );
};
