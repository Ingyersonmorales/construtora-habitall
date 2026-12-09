import React from 'react';
import { 
  ShieldCheck, 
  HardHat, 
  Award, 
  Users, 
  Building2, 
  FileText, 
  CheckCircle2, 
  MapPin,
  Sparkles,
  Scale
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="nosotros" className="py-16 md:py-24 bg-[#F5F1E8] text-[#171716] border-b border-[#E8E3DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Top Split: Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A211B] text-[#E5C9A3] text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C8A77B]" />
              <span>Garantía de Ingeniería HABITALL</span>
            </div>
            
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#1A211B] tracking-tight">
              Revolucionando el Mercado Inmobiliario y Constructor en el Llano
            </h2>

            <p className="text-sm sm:text-base text-[#585D57] leading-relaxed">
              En los Llanos Orientales, muchas personas compran terrenos sin verificar rondas hídricas o sufren sobrecostos por constructores informales. <strong>HABITALL</strong> nació para brindar seguridad total: unimos la gestión inmobiliaria con una firma de ingeniería civil y arquitectura de primer nivel.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-[#E8E3DC] space-y-1.5">
                <div className="flex items-center gap-2 text-[#1A211B] font-bold text-sm">
                  <Scale className="w-4 h-4 text-[#9C794D]" />
                  <span>Seguridad Jurídica 100%</span>
                </div>
                <p className="text-xs text-[#585D57]">
                  Estudio de títulos minucioso ante Supernotariado (SNR) para garantizar compraventas libres de embargos.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#E8E3DC] space-y-1.5">
                <div className="flex items-center gap-2 text-[#1A211B] font-bold text-sm">
                  <HardHat className="w-4 h-4 text-[#9C794D]" />
                  <span>Rigor Estructural NSR-10</span>
                </div>
                <p className="text-xs text-[#585D57]">
                  Obras calculadas con resistencia sísmica y materiales certificados para alta durabilidad en el clima llanero.
                </p>
              </div>
            </div>
          </div>

          {/* Right Image / Badges Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#E8E3DC] aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80"
                alt="Ingenieros Civiles HABITALL en terreno en Casanare"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#9C794D] text-white font-semibold text-xs">
                  <span>Sedes Propias en Casanare y Meta</span>
                </div>
                <h4 className="font-serif-editorial text-xl font-normal">
                  Presencia local y profesionales colegiados en sitio
                </h4>
              </div>
            </div>
          </div>

        </div>

        {/* 3 Steps Process: How HABITALL Works */}
        <div className="space-y-6 pt-6 border-t border-[#E8E3DC]">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-[#1A211B]">
              Nuestro Proceso de Acompañamiento
            </h3>
            <p className="text-xs sm:text-sm text-[#585D57]">
              Desde la selección del lote hasta la entrega de llaves y escrituración.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#E8E3DC] space-y-3 relative shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#1A211B] text-[#E5C9A3] font-bold flex items-center justify-center text-sm">
                01
              </div>
              <h4 className="font-serif-editorial text-lg font-normal text-[#1A211B]">
                Selección y Auditoría Técnica
              </h4>
              <p className="text-xs text-[#585D57] leading-relaxed">
                Revisamos linderos con Dron RTK, analizamos la capacidad portante del suelo y confirmamos la disponibilidad de agua y energía.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E8E3DC] space-y-3 relative shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#1A211B] text-[#E5C9A3] font-bold flex items-center justify-center text-sm">
                02
              </div>
              <h4 className="font-serif-editorial text-lg font-normal text-[#1A211B]">
                Diseño Bioclimático & Licencias
              </h4>
              <p className="text-xs text-[#585D57] leading-relaxed">
                Diseñamos tu vivienda optimizando brisa y sombra. Radicamos planos ante Curaduría Urbana y gestionamos permisos ambientales.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E8E3DC] space-y-3 relative shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#1A211B] text-[#E5C9A3] font-bold flex items-center justify-center text-sm">
                03
              </div>
              <h4 className="font-serif-editorial text-lg font-normal text-[#1A211B]">
                Construcción Llave en Mano
              </h4>
              <p className="text-xs text-[#585D57] leading-relaxed">
                Ejecutamos la obra con precio cerrado y cronograma estricto. Te entregamos tu casa lista para habitar con póliza decenal de estabilidad.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
