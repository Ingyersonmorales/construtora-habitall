import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { City } from '../types';
import { 
  MapPin, 
  Phone, 
  Menu,
  X,
  Building,
  HardHat, 
  ShieldCheck, 
  Compass, 
  MessageCircle,
  Sparkles,
  ChevronDown
} from 'lucide-react';

interface HeaderProps {
  selectedCity: City;
  onSelectCity: (city: City) => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenAdmin?: () => void;
  onOpenConsignment?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  selectedCity,
  onSelectCity,
  activeSection,
  onNavigate,
  onOpenAdmin,
  onOpenConsignment,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'proyectos', label: 'Planos y Proyectos', icon: Compass },
    { id: 'propiedades', label: 'Alquiler y Ventas', icon: Building },
    { id: 'servicios', label: 'Servicios de Construcción', icon: HardHat },
    { id: 'garantia', label: 'Ingeniería & Confianza', icon: ShieldCheck },
    { id: 'sectores', label: 'Guía del Llano', icon: Compass },
    { id: 'nosotros', label: 'Nosotros', icon: Building },
  ];

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent(
      `¡Hola HABITALL! Me comunico desde la plataforma web. Estoy interesado en asesoría para ${
        selectedCity !== 'Todos' ? `propiedades o proyectos en ${selectedCity}` : 'inversión inmobiliaria y construcción en el Llano'
      }. ¿Podrían brindarme información?`
    );
    window.open(`https://wa.me/573104567890?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <header 
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#121312]/95 backdrop-blur-md shadow-xl border-b border-white/10 py-3'
          : 'bg-[#0E100F]/55 backdrop-blur-md border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <div 
            className="cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
            onClick={() => onNavigate('hero')}
            title="HABITALL - Inicio"
          >
            <Logo variant="light" size={isScrolled ? 'sm' : 'md'} />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;

              return (
                <button
                  key={link.id}
                  id={`nav-btn-${link.id}`}
                  onClick={() => onNavigate(link.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#E5C9A3] bg-white/10 font-semibold'
                      : 'text-stone-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#E5C9A3]' : 'text-stone-400'}`} />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: City Selector & WhatsApp Button */}
          <div className="hidden sm:flex items-center gap-3">
            
            {/* City Selector Pill */}
            <div className="relative">
              <button
                id="city-selector-btn"
                onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/15 text-xs font-semibold text-stone-200 hover:border-[#C8A77B]/60 transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#C8A77B]" />
                <span>
                  {selectedCity === 'Todos' ? 'Yopal & Villavo' : selectedCity}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {cityDropdownOpen && (
                <div 
                  id="city-selector-dropdown"
                  className="absolute right-0 mt-2 w-52 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 mb-1">
                    Seleccionar Territorio
                  </div>
                  {(['Todos', 'Yopal', 'Villavicencio'] as City[]).map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        onSelectCity(city);
                        setCityDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between hover:bg-slate-800 transition-colors ${
                        selectedCity === city ? 'text-amber-400 font-bold bg-slate-800/60' : 'text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <MapPin className={`w-3.5 h-3.5 ${selectedCity === city ? 'text-amber-400' : 'text-slate-500'}`} />
                        <span>{city === 'Todos' ? 'Todos los Llanos' : city}</span>
                      </div>
                      <span className="text-[10px] text-slate-400">
                        {city === 'Yopal' ? 'Casanare' : city === 'Villavicencio' ? 'Meta' : 'Ambos'}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {onOpenAdmin && (
              <button
                id="header-admin-btn"
                onClick={onOpenAdmin}
                title="Panel de Administración"
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-xs font-semibold text-[#E5C9A3] hover:bg-white/10 hover:border-[#C8A77B]/60 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[#C8A77B]" />
                <span className="hidden xl:inline">Panel Admin</span>
              </button>
            )}

            {/* Direct WhatsApp Call to Action */}
            <button
              id="header-whatsapp-btn"
              onClick={handleWhatsAppContact}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#9C794D] hover:bg-[#B08A5A] text-white font-semibold text-xs shadow-md transition-all duration-200 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="whitespace-nowrap">WhatsApp Ingenieros</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Quick WhatsApp on Mobile Header */}
            <button
              onClick={handleWhatsAppContact}
              className="p-2 rounded-lg bg-amber-500 text-slate-950 font-bold hover:bg-amber-400"
              title="Contactar por WhatsApp"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950" />
            </button>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-label="Abrir menú de navegación"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div 
          id="mobile-drawer-menu"
          className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 space-y-4 shadow-2xl"
        >
          {/* Mobile City Selector */}
          <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>Ciudad de Operación</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(['Todos', 'Yopal', 'Villavicencio'] as City[]).map((city) => (
                <button
                  key={city}
                  onClick={() => {
                    onSelectCity(city);
                  }}
                  className={`py-1.5 px-2 text-xs font-semibold rounded-lg text-center transition-colors ${
                    selectedCity === city
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {city === 'Todos' ? 'Ambas' : city}
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    onNavigate(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-[#C8A77B]" />
                    <span>{link.label}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Direct WhatsApp Call */}
          <button
            onClick={() => {
              handleWhatsAppContact();
              setMobileMenuOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 hover:bg-amber-400"
          >
            <MessageCircle className="w-5 h-5 fill-slate-950" />
            <span>Hablar con un Ingeniero Civil por WhatsApp</span>
          </button>
        </div>
      )}
    </header>
  );
};
