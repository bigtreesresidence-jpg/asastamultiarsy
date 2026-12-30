import React from 'react';
import { Project } from '../data/projects';
import { X, MapPin, Maximize2, Calendar, ShieldCheck, Check, MessageCircle } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 text-slate-700 hover:text-slate-950 hover:bg-white border border-slate-200 shadow-md transition-colors"
          aria-label="Tutup Detail Proyek"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image in Modal */}
        <div className="relative h-72 sm:h-96 w-full overflow-hidden bg-slate-100">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
          
          <div className="absolute bottom-4 left-6 right-6">
            <span className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
              {project.categoryLabel}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              {project.title}
            </h2>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6 bg-white">
          
          {/* Metadata Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3.5 px-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-700 shrink-0" />
              <div>
                <p className="text-slate-500 text-[10px] font-semibold uppercase">Lokasi</p>
                <p className="font-semibold text-slate-950">{project.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Maximize2 className="w-4 h-4 text-amber-700 shrink-0" />
              <div>
                <p className="text-slate-500 text-[10px] font-semibold uppercase">Luas Bangunan</p>
                <p className="font-semibold text-slate-950 tabular-nums">{project.area}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-700 shrink-0" />
              <div>
                <p className="text-slate-500 text-[10px] font-semibold uppercase">Durasi Pengerjaan</p>
                <p className="font-semibold text-slate-950 tabular-nums">{project.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
              <div>
                <p className="text-slate-500 text-[10px] font-semibold uppercase">Status Konstruksi</p>
                <p className="font-semibold text-emerald-700">{project.status}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-2">
              Deskripsi &amp; Lingkup Pengerjaan
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Technical Specifications */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
              Spesifikasi Teknis Material &amp; Struktur
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.specs.map((item, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-[11px] font-semibold text-amber-700 block">
                    {item.label}
                  </span>
                  <span className="text-xs font-semibold text-slate-900 block mt-0.5">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Highlights */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
              Catatan Keunggulan Proyek
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-700">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom Call To Action in Modal */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-600">
              Tertarik membangun proyek serupa dengan mutu dan standar CV Asasta Multiarsi?
            </div>
            <a
              href={`https://wa.me/6285287083443?text=Halo%20CV%20Asasta%20Multiarsi,%20saya%20melihat%20portofolio%20${encodeURIComponent(project.title)}%20dan%20ingin%20konsultasi%20membangun%20proyek%20serupa.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-slate-950 hover:bg-amber-700 rounded-md shadow-md transition-all whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Konsultasikan Proyek Seperti Ini</span>
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};
