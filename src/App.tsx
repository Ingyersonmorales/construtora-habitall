import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsCatalog } from './components/ProjectsCatalog';
import { PropertyCatalog } from './components/PropertyCatalog';
import { ConstructionServices } from './components/ConstructionServices';
import { LlanosMapExplorer } from './components/LlanosMapExplorer';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { PropertyModal } from './components/PropertyModal';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { AdminPropertyManager } from './components/AdminPropertyManager';
import { AdminLoginModal } from './components/AdminLoginModal';
import { ConsignmentModal } from './components/ConsignmentModal';
import { LegalModal, LegalTab } from './components/LegalModal';
import { CookieBanner } from './components/CookieBanner';
import { PROPERTIES_DATA } from './data/properties';
import { fetchProperties, supabase } from './lib/supabase';
import { City, Property, PropertyType } from './types';

export default function App() {
  const [properties, setProperties] = useState<Property[]>(PROPERTIES_DATA);
  const [selectedCity, setSelectedCity] = useState<City>('Todos');
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [primarySection, setPrimarySection] = useState<'proyectos' | 'propiedades'>('proyectos');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [catalogFilterType, setCatalogFilterType] = useState<PropertyType | 'todos'>('todos');
  const [catalogSearchQuery, setCatalogSearchQuery] = useState<string>('');
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [isConsignmentOpen, setIsConsignmentOpen] = useState(false);
  const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab>('habeas-data');

  useEffect(() => {
    loadLiveProperties();
  }, []);

  useEffect(() => {
    if (!supabase) return;

    let isMounted = true;
    const isAdminSession = (session: { user?: { app_metadata?: Record<string, unknown> } } | null) =>
      session?.user?.app_metadata?.role === 'admin';

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (isMounted) {
        setIsAdminAuthenticated(isAdminSession(session));
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isMounted) return;
      const isAuthed = isAdminSession(session);
      setIsAdminAuthenticated(isAuthed);
      if (!isAuthed) {
        setIsAdminOpen(false);
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const loadLiveProperties = async () => {
    try {
      const data = await fetchProperties();
      if (data && data.length > 0) {
        setProperties(data);
      }
    } catch (err) {
      console.warn('Error loading live properties:', err);
    }
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleHeroSearch = (filters: {
    tab: 'comprar' | 'alquilar';
    city: City;
    type?: PropertyType | 'todos';
    priceRange?: string;
    onlyVerified?: boolean;
    searchQuery?: string;
  }) => {
    setSelectedCity(filters.city);
    if (filters.type) {
      setCatalogFilterType(filters.type);
    }
    if (filters.searchQuery) {
      setCatalogSearchQuery(filters.searchQuery);
    }
    setPrimarySection('propiedades');
    setTimeout(() => scrollToSection('propiedades'), 50);
  };

  const handleChoosePrimarySection = (
    section: 'proyectos' | 'propiedades',
    shouldScroll = true
  ) => {
    setPrimarySection(section);
    if (shouldScroll) {
      setTimeout(() => scrollToSection(section), 50);
    }
  };

  return (
    <div className="min-h-screen bg-[#121413] text-[#F8F5EE] flex flex-col font-sans selection:bg-[#9C794D] selection:text-white">
      
      {/* Top Header */}
      <Header
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenAdmin={() => {
          if (!isAdminAuthenticated) {
            setIsAdminLoginOpen(true);
          } else {
            setIsAdminOpen(true);
          }
        }}
        onOpenConsignment={() => setIsConsignmentOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <Hero
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
          onSearch={handleHeroSearch}
          onChooseSection={handleChoosePrimarySection}
        />

        {primarySection === 'proyectos' ? (
          <>
            <ProjectsCatalog />
            <PropertyCatalog
              properties={properties}
              selectedCity={selectedCity}
              onSelectCity={setSelectedCity}
              onOpenDetails={(property) => setSelectedProperty(property)}
              activeFilterType={catalogFilterType}
              initialSearchQuery={catalogSearchQuery}
            />
          </>
        ) : (
          <>
            <PropertyCatalog
              properties={properties}
              selectedCity={selectedCity}
              onSelectCity={setSelectedCity}
              onOpenDetails={(property) => setSelectedProperty(property)}
              activeFilterType={catalogFilterType}
              initialSearchQuery={catalogSearchQuery}
            />
            <ProjectsCatalog />
          </>
        )}

        {/* Engineering & Construction Services Module */}
        <ConstructionServices />

        {/* Llanos Regional Sector Guide & Map Explorer */}
        <LlanosMapExplorer
          selectedCity={selectedCity}
          onFilterByCity={setSelectedCity}
        />

        {/* About & Engineering Trust Guarantee */}
        <AboutSection />

      </main>

      {/* Cookie Consent Banner */}
      <CookieBanner
        onOpenLegalModal={(tab) => {
          setLegalTab(tab);
          setIsLegalModalOpen(true);
        }}
      />

      {/* Legal & Habeas Data Modal */}
      <LegalModal
        isOpen={isLegalModalOpen}
        onClose={() => setIsLegalModalOpen(false)}
        initialTab={legalTab}
      />

      {/* Consignment Modal (Quiero Vender / Alquilar mi Casa) */}
      <ConsignmentModal
        isOpen={isConsignmentOpen}
        onClose={() => setIsConsignmentOpen(false)}
        onOpenLegalModal={(tab) => {
          setLegalTab(tab);
          setIsLegalModalOpen(true);
        }}
      />

      {/* Footer */}
      <Footer
        onNavigate={scrollToSection}
        onOpenLegalModal={(tab) => {
          setLegalTab(tab);
          setIsLegalModalOpen(true);
        }}
      />

      {/* Property Technical Modal Dossier */}
      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />

      {/* Floating Action Button (WhatsApp & Quick Actions) */}
      <WhatsAppFloatingButton selectedCity={selectedCity} />

      {/* Supabase Cloud Admin Panel */}
      {isAdminAuthenticated && (
        <AdminPropertyManager
          isOpen={isAdminOpen}
          onClose={() => setIsAdminOpen(false)}
          properties={properties}
          onRefreshProperties={loadLiveProperties}
          onLogout={async () => {
            if (supabase) {
              await supabase.auth.signOut();
            }
            setIsAdminAuthenticated(false);
            setIsAdminOpen(false);
          }}
        />
      )}

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onLoginSuccess={() => {
          setIsAdminAuthenticated(true);
          setIsAdminOpen(true);
        }}
      />

    </div>
  );
}
