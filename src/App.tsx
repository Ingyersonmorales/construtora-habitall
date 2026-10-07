import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectPortfolio } from './components/ProjectPortfolio';
import { BlueprintViewer } from './components/BlueprintViewer';
import { ProjectConfigurator } from './components/ProjectConfigurator';
import { MaterialsCatalog } from './components/MaterialsCatalog';
import { EngineeringLedgerForm } from './components/EngineeringLedgerForm';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { DossierPreviewModal } from './components/DossierPreviewModal';
import { ProjectItem } from './types/architecture';

export default function App() {
  const [activeScreen, setActiveScreen] = useState('collection');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeDossier, setActiveDossier] = useState<any | null>(null);

  const handleOpenConsultation = () => {
    setActiveScreen('consultation');
    const el = document.getElementById('consultation');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenConfigurator = () => {
    setActiveScreen('configurator');
    const el = document.getElementById('configurator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenBlueprint = () => {
    setActiveScreen('blueprint');
    const el = document.getElementById('blueprint');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExploreProjects = () => {
    setActiveScreen('collection');
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId: string) => {
    setActiveScreen(sectionId);
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0e1511] text-[#dde4dd] flex flex-col font-sans selection:bg-[#d4af37] selection:text-[#0e1511]">
      
      {/* Top Bar Navigation */}
      <Navbar
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        onOpenConsultation={handleOpenConsultation}
      />

      {/* Main Architectural Presentation */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          onExploreProjects={handleExploreProjects}
          onOpenConfigurator={handleOpenConfigurator}
          onOpenBlueprint={handleOpenBlueprint}
        />

        {/* Screen 1: Colección de Retiros & Proyectos */}
        <ProjectPortfolio
          onSelectProject={(proj) => setSelectedProject(proj)}
          onOpenConfigurator={handleOpenConfigurator}
        />

        {/* Screen 2: Blueprint Técnico & Capas CAD Bioclimáticas */}
        <BlueprintViewer
          onOpenConsultation={handleOpenConsultation}
        />

        {/* Screen 3: Configurador de Finca & Estudio de Viabilidad */}
        <ProjectConfigurator
          onGenerateDossier={(dossierData) => setActiveDossier(dossierData)}
        />

        {/* Screen 4: Materiales Tectónicos & Resistencia al Trópico */}
        <MaterialsCatalog />

        {/* Screen 5: Agendar Visita Técnica a Predio / Ledger Form */}
        <EngineeringLedgerForm />
      </main>

      {/* Quiet Architectural Footer */}
      <Footer onNavigate={handleNavigateSection} />

      {/* Project Detail Modal / Dossier Drawer */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenConsultation={handleOpenConsultation}
        />
      )}

      {/* Stamped Printable Engineering Dossier Preview Modal */}
      {activeDossier && (
        <DossierPreviewModal
          dossier={activeDossier}
          onClose={() => setActiveDossier(null)}
          onOpenConsultation={handleOpenConsultation}
        />
      )}

    </div>
  );
}
