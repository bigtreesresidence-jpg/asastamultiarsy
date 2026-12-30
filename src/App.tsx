import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { ProjectGallery } from './components/ProjectGallery';
import { CostEstimator } from './components/CostEstimator';
import { ProcessFlow } from './components/ProcessFlow';
import { OfficeLocation } from './components/OfficeLocation';
import { ContactConsultation } from './components/ContactConsultation';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-amber-200 selection:text-slate-950">
      {/* Top Bar following Top Bar Contract */}
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* Core Services: Rumah, Gedung, Sekolah */}
        <Services />

        {/* Featured Projects Gallery with Filter & Details Modal */}
        <ProjectGallery />

        {/* Interactive Construction RAB Cost Estimator */}
        <CostEstimator />

        {/* 6 Structured Project Workflow Steps */}
        <ProcessFlow />

        {/* Verified Office Location with Google Maps Coordinates */}
        <OfficeLocation />

        {/* Consultation & Survey Booking Form */}
        <ContactConsultation />
      </main>

      {/* Footer */}
      <Footer />

      {/* Quick WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
