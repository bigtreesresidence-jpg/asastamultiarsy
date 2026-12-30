import React, { useState } from 'react';
import { PROJECTS, Project } from '../data/projects';
import { ProjectModal } from './ProjectModal';
import { ArrowUpRight, MapPin, Maximize2 } from 'lucide-react';

export const ProjectGallery: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'rumah' | 'gedung' | 'sekolah'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = filter === 'all' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="portofolio" className="py-20 bg-white border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-xs font-semibold tracking-wider uppercase text-amber-700 mb-2">
              Bukti Kualitas Nyata di Lapangan
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight">
              Galeri Proyek Unggulan Konstruksi
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              Dokumentasi hasil pengerjaan pembangunan rumah tinggal mewah, gedung komersial, dan kampus sekolah yang telah diselesaikan dengan standar teknis presisi.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex items-center gap-1.5 p-1.5 bg-slate-100 rounded-lg border border-slate-200 self-start md:self-auto overflow-x-auto max-w-full">
            <button
              onClick={() => setFilter('all')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 ${
                filter === 'all'
                  ? 'bg-slate-950 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Semua Proyek
            </button>
            <button
              onClick={() => setFilter('rumah')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 ${
                filter === 'rumah'
                  ? 'bg-slate-950 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Rumah Tinggal
            </button>
            <button
              onClick={() => setFilter('gedung')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 ${
                filter === 'gedung'
                  ? 'bg-slate-950 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Gedung &amp; Komersial
            </button>
            <button
              onClick={() => setFilter('sekolah')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 ${
                filter === 'sekolah'
                  ? 'bg-slate-950 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Gedung Sekolah
            </button>
          </div>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-amber-500/60 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Project Image Card */}
                <div className="relative h-64 w-full overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent pointer-events-none" />
                  
                  {/* Category unboxed tag on image bottom */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="font-semibold text-amber-300 uppercase tracking-wider text-[11px]">
                      {project.categoryLabel}
                    </span>
                    <span className="text-[11px] text-emerald-300 font-semibold bg-slate-950/80 px-2 py-0.5 rounded">
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  {/* Metadata with typographic separators */}
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {project.location}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1 tabular-nums">
                      <Maximize2 className="w-3.5 h-3.5 text-slate-400" />
                      {project.area}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-950 group-hover:text-amber-800 transition-colors line-clamp-1">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {project.excerpt}
                  </p>
                </div>
              </div>

              {/* Action link */}
              <div className="px-6 pb-6 pt-2">
                <div className="flex items-center justify-between pt-4 border-t border-slate-200 text-xs font-bold text-amber-700 group-hover:text-slate-950 transition-colors">
                  <span>Lihat Spesifikasi Lengkap</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
