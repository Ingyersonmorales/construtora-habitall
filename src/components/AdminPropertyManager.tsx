import React, { useState, useEffect } from 'react';
import { Property, PropertyType, TransactionType, PropertyStatus, EngineeringStatus, City, QuoteRecord, ConsignmentRequest } from '../types';
import { saveProperty, deleteProperty, fetchQuotes, fetchConsignments, deleteConsignment } from '../lib/supabase';
import { isValidImageUrl, sanitizeInput } from '../lib/security';
import { 
  X, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  RefreshCw, 
  Building2, 
  FileText, 
  CheckCircle2, 
  Clock, 
  Phone, 
  Mail, 
  MapPin, 
  DollarSign, 
  ShieldCheck,
  Search,
  MessageCircle,
  Home,
  Check
} from 'lucide-react';

interface AdminPropertyManagerProps {
  isOpen: boolean;
  onClose: () => void;
  properties: Property[];
  onRefreshProperties: () => void;
  onLogout?: () => void;
}

export const AdminPropertyManager: React.FC<AdminPropertyManagerProps> = ({
  isOpen,
  onClose,
  properties,
  onRefreshProperties,
  onLogout
}) => {
  const [activeTab, setActiveTab] = useState<'properties' | 'new-edit' | 'consignments' | 'quotes'>('properties');
  const [editingProperty, setEditingProperty] = useState<Partial<Property> | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCity, setFilterCity] = useState<City>('Todos');
  const [quotes, setQuotes] = useState<QuoteRecord[]>([]);
  const [consignments, setConsignments] = useState<ConsignmentRequest[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Form states for new/edit
  const [formCode, setFormCode] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formCity, setFormCity] = useState<'Yopal' | 'Villavicencio'>('Yopal');
  const [formSector, setFormSector] = useState('');
  const [formType, setFormType] = useState<PropertyType>('Casa Urbana');
  const [formTransaction, setFormTransaction] = useState<TransactionType>('Venta');
  const [formPrice, setFormPrice] = useState<number>(280000000);
  const [formArea, setFormArea] = useState<number>(180);
  const [formBuiltArea, setFormBuiltArea] = useState<number>(140);
  const [formBedrooms, setFormBedrooms] = useState<number>(3);
  const [formBathrooms, setFormBathrooms] = useState<number>(2);
  const [formGarages, setFormGarages] = useState<number>(1);
  const [formTopography, setFormTopography] = useState('Plano 100%');
  const [formEngineeringStatus, setFormEngineeringStatus] = useState<EngineeringStatus>('Construcción Tradicional');
  const [formLegalStatus, setFormLegalStatus] = useState('Escritura Pública y Tradición Libre');
  const [formStatus, setFormStatus] = useState<PropertyStatus>('Disponible');
  const [formImages, setFormImages] = useState<string>('https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80');
  const [formDescription, setFormDescription] = useState('');
  const [formFeatured, setFormFeatured] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadAllCloudData();
    }
  }, [isOpen]);

  const loadAllCloudData = async () => {
    setLoadingData(true);
    const [quotesData, consignmentsData] = await Promise.all([
      fetchQuotes(),
      fetchConsignments()
    ]);
    setQuotes(quotesData);
    setConsignments(consignmentsData);
    setLoadingData(false);
  };

  const handleStartCreate = () => {
    setEditingProperty(null);
    setFormCode(`REF-${formCity === 'Yopal' ? 'YP' : 'VC'}-${Math.floor(100 + Math.random() * 900)}`);
    setFormTitle('');
    setFormSector('');
    setFormType('Casa Urbana');
    setFormTransaction('Venta');
    setFormPrice(280000000);
    setFormArea(180);
    setFormBuiltArea(140);
    setFormBedrooms(3);
    setFormBathrooms(2);
    setFormGarages(1);
    setFormTopography('Plano 100%');
    setFormEngineeringStatus('Construcción Tradicional');
    setFormLegalStatus('Escritura Pública y Tradición Libre');
    setFormStatus('Disponible');
    setFormImages('https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80');
    setFormDescription('Excelente inmueble con excelente ubicación en los Llanos Orientales.');
    setFormFeatured(false);
    setActiveTab('new-edit');
  };

  const handleStartEdit = (prop: Property) => {
    setEditingProperty(prop);
    setFormCode(prop.code);
    setFormTitle(prop.title);
    setFormCity(prop.city);
    setFormSector(prop.sector);
    setFormType(prop.type);
    setFormTransaction(prop.transaction);
    setFormPrice(prop.price);
    setFormArea(prop.area);
    setFormBuiltArea(prop.builtArea || 0);
    setFormBedrooms(prop.bedrooms || 0);
    setFormBathrooms(prop.bathrooms || 0);
    setFormGarages(prop.garages || 0);
    setFormTopography(prop.topography);
    setFormEngineeringStatus(prop.engineeringStatus || 'Construcción Tradicional');
    setFormLegalStatus(prop.legalStatus);
    setFormStatus(prop.status || 'Disponible');
    setFormImages(prop.images?.join(', ') || '');
    setFormDescription(prop.description || '');
    setFormFeatured(prop.featured || false);
    setActiveTab('new-edit');
  };

  const handleSavePropertyForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const imageArray = formImages
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const invalidUrl = imageArray.find(url => !isValidImageUrl(url));
    if (invalidUrl) {
      setFormError('Una o más URLs de imagen no son válidas. Solo se permiten enlaces https:// o rutas /projects/...');
      return;
    }

    setIsSaving(true);

    const newProp: Property = {
      id: editingProperty?.id || `custom-${Date.now()}`,
      code: sanitizeInput(formCode) || `REF-LL-${Date.now().toString().slice(-4)}`,
      title: sanitizeInput(formTitle),
      city: formCity,
      department: formCity === 'Yopal' ? 'Casanare' : 'Meta',
      sector: sanitizeInput(formSector),
      type: formType,
      transaction: formTransaction,
      price: Number(formPrice),
      priceFormatted: `$ ${Number(formPrice).toLocaleString('es-CO')} COP`,
      area: Number(formArea),
      builtArea: formBuiltArea ? Number(formBuiltArea) : undefined,
      bedrooms: formBedrooms ? Number(formBedrooms) : undefined,
      bathrooms: formBathrooms ? Number(formBathrooms) : undefined,
      garages: formGarages ? Number(formGarages) : undefined,
      topography: sanitizeInput(formTopography),
      services: editingProperty?.services || {
        water: 'Pozo profundo certificado / Acueducto',
        power: 'Red eléctrica 220V',
        gas: 'Red de Gas Cusiana',
        access: 'Vía en buen estado',
        internet: 'Fibra Óptica disponible'
      },
      civilEngineeringVerified: formEngineeringStatus === 'Verificado NSR-10 / Suelo',
      engineeringStatus: formEngineeringStatus,
      civilEngineerName: 'Ing. HABITALL Llanos',
      engineeringVerificationDate: '2026',
      engineerNotes: `Estado Técnico: ${formEngineeringStatus}. Registrado en HABITALL.`,
      legalStatus: sanitizeInput(formLegalStatus),
      soilStudySummary: 'Topografía apta para desarrollo según normatividad.',
      potZoning: 'Suelo apto para desarrollo según POT municipal.',
      images: imageArray.length > 0 ? imageArray : ['https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80'],
      hasVideoHD: false,
      hasDroneView: false,
      hasVirtualTour: false,
      featured: formFeatured,
      status: formStatus,
      coordinates: {
        lat: formCity === 'Yopal' ? 5.3377 : 4.1420,
        lng: formCity === 'Yopal' ? -72.3958 : -73.6266
      },
      description: sanitizeInput(formDescription),
      highlights: ['Ubicación estratégica', 'Documentos al día', 'Asesoría HABITALL'],
      climateDetails: 'Clima tropical cálido llanero.'
    };

    const result = await saveProperty(newProp);
    setIsSaving(false);

    if (!result.success) {
      setFormError(result.error || 'No fue posible guardar la propiedad.');
      if (result.unauthorized) {
        onLogout?.();
      }
      return;
    }

    setSuccessMessage('¡Propiedad guardada con éxito en la nube y catálogo!');
    setTimeout(() => setSuccessMessage(null), 3500);
    onRefreshProperties();
    setActiveTab('properties');
  };

  const handleDelete = async (propId: string, title: string) => {
    if (window.confirm(`¿Estás seguro de eliminar la propiedad "${title}"?`)) {
      setFormError(null);
      const result = await deleteProperty(propId);
      if (!result.success) {
        setFormError(result.error || 'No fue posible eliminar la propiedad.');
        if (result.unauthorized) {
          onLogout?.();
        }
        return;
      }
      onRefreshProperties();
    }
  };

  const handleQuickStatusChange = async (prop: Property, newStatus: PropertyStatus) => {
    setFormError(null);
    const updated = { ...prop, status: newStatus };
    const result = await saveProperty(updated);
    if (!result.success) {
      setFormError(result.error || 'No fue posible actualizar el estado.');
      if (result.unauthorized) {
        onLogout?.();
      }
      return;
    }
    onRefreshProperties();
  };

  // Convert consignment to live property
  const handleApproveConsignment = (c: ConsignmentRequest) => {
    setEditingProperty(null);
    setFormCode(c.consign_code ? `REF-${c.city.slice(0, 2).toUpperCase()}-${c.consign_code.slice(-3)}` : 'REF-LL-200');
    setFormTitle(`${c.propertyType} en ${c.sector} (${c.operationType})`);
    setFormCity(c.city === 'Villavicencio' ? 'Villavicencio' : 'Yopal');
    setFormSector(c.sector);
    setFormType(c.propertyType);
    setFormTransaction(c.operationType);
    setFormPrice(c.expectedPrice);
    setFormArea(c.areaM2);
    setFormBuiltArea(c.builtAreaM2 || 0);
    setFormBedrooms(c.bedrooms || 0);
    setFormBathrooms(c.bathrooms || 0);
    setFormGarages(1);
    setFormTopography('Plano 100%');
    setFormEngineeringStatus(c.engineeringStatus || 'Construcción Tradicional');
    setFormLegalStatus(c.hasDeed ? 'Escritura Pública y Tradición Libre' : 'En Proceso de Desenglobe Notarial');
    setFormStatus('Disponible');
    setFormImages(c.images?.length ? c.images.join(', ') : 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80');
    setFormDescription(c.description || `Inmueble consignado por ${c.ownerName}. Contacto: ${c.phone}`);
    setFormFeatured(false);
    setActiveTab('new-edit');
  };

  if (!isOpen) return null;

  const filteredProperties = properties.filter(p => {
    const matchCity = filterCity === 'Todos' || p.city === filterCity;
    const matchSearch = searchQuery === '' || 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sector.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCity && matchSearch;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        
        /* Modal Header */
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black font-heading text-white flex items-center gap-2">
                Panel de Administración HABITALL
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Nube Conectada
                </span>
              </h2>
              <p className="text-xs text-slate-400">Gestión de catálogo, solicitudes de propietarios (consignaciones) y cotizaciones</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {onLogout && (
              <button
                onClick={onLogout}
                className="px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-bold border border-red-500/20 transition-colors"
                title="Cerrar sesión"
              >
                Cerrar Sesión
              </button>
            )}
            <button 
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 py-3 border-b border-slate-800 flex flex-wrap gap-2 bg-slate-900/90">
          <button
            onClick={() => setActiveTab('properties')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === 'properties'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Building2 className="w-4 h-4" />
            Catálogo ({properties.length})
          </button>

          <button
            onClick={handleStartCreate}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === 'new-edit'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Plus className="w-4 h-4" />
            {editingProperty ? 'Editar Inmueble' : '+ Nueva Propiedad'}
          </button>

          <button
            onClick={() => { setActiveTab('consignments'); loadAllCloudData(); }}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === 'consignments'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Home className="w-4 h-4" />
            Consignaciones / Vender ({consignments.length})
          </button>

          <button
            onClick={() => { setActiveTab('quotes'); loadAllCloudData(); }}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === 'quotes'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FileText className="w-4 h-4" />
            Cotizaciones Obra ({quotes.length})
          </button>
        </div>

        {/* Success Alert */}
        {successMessage && (
          <div className="mx-6 mt-4 p-3 bg-emerald-500/15 border border-emerald-500/40 rounded-2xl flex items-center gap-2 text-emerald-300 text-sm animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Error Alert */}
        {formError && (
          <div className="mx-6 mt-4 p-3 bg-rose-500/15 border border-rose-500/40 rounded-2xl flex items-center justify-between gap-2 text-rose-200 text-sm animate-in fade-in">
            <span>{formError}</span>
            <button
              type="button"
              onClick={() => setFormError(null)}
              className="text-xs font-bold text-rose-300 hover:text-white cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        )}

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          
          {/* TAB 1: PROPERTIES LIST */}
          {activeTab === 'properties' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar por código, título o sector..."
                    className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <select
                    value={filterCity}
                    onChange={(e) => setFilterCity(e.target.value as City)}
                    className="px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-amber-500"
                  >
                    <option value="Todos">Todas las Ciudades</option>
                    <option value="Yopal">Yopal (Casanare)</option>
                    <option value="Villavicencio">Villavicencio (Meta)</option>
                  </select>

                  <button
                    onClick={onRefreshProperties}
                    title="Recargar desde Supabase"
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Grid of properties */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {filteredProperties.map(prop => (
                  <div 
                    key={prop.id}
                    className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 hover:border-slate-600 transition-all flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <img 
                        src={prop.images?.[0] || 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=400&q=80'} 
                        alt={prop.title}
                        className="w-20 h-20 rounded-xl object-cover border border-slate-700 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-amber-400 border border-slate-700">
                            {prop.code}
                          </span>
                          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                            prop.status === 'Vendido' ? 'bg-red-500/20 text-red-300 border-red-500/30' :
                            prop.status === 'Separado' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' :
                            'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          }`}>
                            {prop.status || 'Disponible'}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-white truncate">{prop.title}</h4>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-amber-500" />
                          {prop.sector}, {prop.city} ({prop.area} m²)
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-bold text-amber-400 font-mono">{prop.priceFormatted}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700">
                            {prop.engineeringStatus || 'Construcción Tradicional'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between flex-wrap gap-2 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-400 text-[11px]">Estado:</span>
                        <select
                          value={prop.status || 'Disponible'}
                          onChange={(e) => handleQuickStatusChange(prop, e.target.value as PropertyStatus)}
                          className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-slate-200 text-xs focus:outline-none focus:border-amber-500"
                        >
                          <option value="Disponible">Disponible</option>
                          <option value="Separado">Separado</option>
                          <option value="En Construcción">En Construcción</option>
                          <option value="Vendido">Vendido</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleStartEdit(prop)}
                          className="px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-white flex items-center gap-1 transition-colors"
                        >
                          <Edit3 className="w-3 h-3 text-amber-400" />
                          Editar
                        </button>
                        <button
                          onClick={() => handleDelete(prop.id, prop.title)}
                          className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: CREATE / EDIT FORM */}
          {activeTab === 'new-edit' && (
            <form onSubmit={handleSavePropertyForm} className="space-y-4 max-w-3xl mx-auto">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-amber-500" />
                  {editingProperty ? `Editar Inmueble (${editingProperty.code})` : 'Publicar Nuevo Inmueble'}
                </h3>
                <span className="text-xs text-amber-400 font-mono">Sincronización en tiempo real</span>
              </div>

              {formError && (
                <div className="p-3 bg-red-500/15 border border-red-500/30 rounded-xl text-red-300 text-xs">
                  ⚠️ {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Código de Referencia *</label>
                  <input
                    type="text"
                    required
                    maxLength={32}
                    value={formCode}
                    onChange={(e) => setFormCode(e.target.value)}
                    placeholder="Ej: REF-YP-108"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Título del Inmueble *</label>
                  <input
                    type="text"
                    required
                    maxLength={150}
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="Ej: Casa Urbana 3 Niveles en Amarilo"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Ciudad *</label>
                  <select
                    value={formCity}
                    onChange={(e) => setFormCity(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Yopal">Yopal (Casanare)</option>
                    <option value="Villavicencio">Villavicencio (Meta)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Sector / Vereda *</label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={formSector}
                    onChange={(e) => setFormSector(e.target.value)}
                    placeholder="Ej: Sirivana / Vanguardia / Amarilo"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Tipo de Inmueble *</label>
                  <select
                    value={formType}
                    onChange={(e) => setFormType(e.target.value as PropertyType)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Casa Urbana">Casa Urbana</option>
                    <option value="Casa Campestre">Casa Campestre</option>
                    <option value="Lote Campestre">Lote Campestre</option>
                    <option value="Finca / Parcela">Finca / Parcela</option>
                    <option value="Apartamento">Apartamento</option>
                    <option value="Local Comercial">Local Comercial</option>
                    <option value="Proyecto sobre Planos">Proyecto sobre Planos</option>
                  </select>
                </div>

                {/* State of structural/soil studies */}
                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Estado Técnico & Sismoresistencia</label>
                  <select
                    value={formEngineeringStatus}
                    onChange={(e) => setFormEngineeringStatus(e.target.value as EngineeringStatus)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-amber-300 focus:outline-none focus:border-amber-500"
                  >
                    <option value="Construcción Tradicional">Construcción Tradicional (Sin estudio previo)</option>
                    <option value="Verificado NSR-10 / Suelo">Verificado con Estudio NSR-10 / Suelos</option>
                    <option value="En Trámite de Peritaje">En Trámite de Peritaje / Licencia</option>
                    <option value="Lote sin Construir">Lote sin Construir (Requiere estudio)</option>
                    <option value="No Aplica">No Aplica</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Precio en Pesos (COP) *</label>
                  <input
                    type="number"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                    placeholder="280000000"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Área del Terreno (m²) *</label>
                  <input
                    type="number"
                    required
                    value={formArea}
                    onChange={(e) => setFormArea(Number(e.target.value))}
                    placeholder="180"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Área Construida (m²)</label>
                  <input
                    type="number"
                    value={formBuiltArea}
                    onChange={(e) => setFormBuiltArea(Number(e.target.value))}
                    placeholder="140"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Habitaciones / Baños</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={formBedrooms}
                      onChange={(e) => setFormBedrooms(Number(e.target.value))}
                      placeholder="Habitaciones"
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500 font-mono text-xs"
                    />
                    <input
                      type="number"
                      value={formBathrooms}
                      onChange={(e) => setFormBathrooms(Number(e.target.value))}
                      placeholder="Baños"
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500 font-mono text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Estado Comercial</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as PropertyStatus)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Disponible">Disponible</option>
                    <option value="Separado">Separado</option>
                    <option value="En Construcción">En Construcción</option>
                    <option value="Vendido">Vendido</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium">Estado Jurídico</label>
                  <input
                    type="text"
                    maxLength={150}
                    value={formLegalStatus}
                    onChange={(e) => setFormLegalStatus(e.target.value)}
                    placeholder="Escritura Pública y Tradición Libre"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-1 text-xs sm:text-sm">
                <label className="text-slate-300 font-medium">URLs de Fotos (separadas por coma)</label>
                <textarea
                  rows={2}
                  maxLength={1500}
                  value={formImages}
                  onChange={(e) => setFormImages(e.target.value)}
                  placeholder="https://images.unsplash.com/..., /projects/..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500 text-xs font-mono"
                />
              </div>

              <div className="space-y-1 text-xs sm:text-sm">
                <label className="text-slate-300 font-medium">Descripción y Características</label>
                <textarea
                  rows={3}
                  maxLength={2000}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Detalles sobre distribución, cercanía a vías, servicios..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500 text-xs"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="chk-featured-admin"
                  checked={formFeatured}
                  onChange={(e) => setFormFeatured(e.target.checked)}
                  className="w-4 h-4 rounded text-amber-500 bg-slate-800 border-slate-700 focus:ring-amber-500"
                />
                <label htmlFor="chk-featured-admin" className="text-xs text-slate-300 font-medium cursor-pointer">
                  Destacar este inmueble en la página principal
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveTab('properties')}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs sm:text-sm font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-amber-500/25 transition-all"
                >
                  <Save className="w-4 h-4" />
                  {isSaving ? 'Guardando...' : 'Guardar y Publicar'}
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: CONSIGNMENTS (PROPIETARIOS QUE QUIEREN VENDER / ALQUILAR) */}
          {activeTab === 'consignments' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">Solicitudes de Propietarios (Consignaciones)</h3>
                  <p className="text-xs text-slate-400">Clientes que desean vender o alquilar su casa, finca o lote con HABITALL</p>
                </div>
                <button
                  onClick={loadAllCloudData}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
                  Actualizar
                </button>
              </div>

              {consignments.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-sm">
                  <Home className="w-10 h-10 mx-auto mb-2 opacity-40 text-amber-500" />
                  No hay solicitudes de consignación aún. Cuando un cliente use "+ Consignar Inmueble" aparecerá aquí.
                </div>
              ) : (
                <div className="space-y-3">
                  {consignments.map(c => (
                    <div 
                      key={c.id}
                      className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-amber-400 border border-slate-700">
                            {c.consign_code || 'CNS-PENDIENTE'}
                          </span>
                          <span className="text-xs font-black px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                            {c.operationType?.toUpperCase()} • {c.propertyType}
                          </span>
                          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {c.created_at ? new Date(c.created_at).toLocaleDateString('es-CO') : 'Reciente'}
                          </span>
                        </div>

                        <h4 className="text-sm font-bold text-white">
                          Propietario: {c.ownerName}
                        </h4>

                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-300">
                          <span className="flex items-center gap-1 text-emerald-400">
                            <Phone className="w-3 h-3" /> {c.phone}
                          </span>
                          {c.email && (
                            <span className="flex items-center gap-1">
                              <Mail className="w-3 h-3" /> {c.email}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {c.city} - {c.sector}
                          </span>
                        </div>

                        <div className="text-xs text-slate-300 pt-1 flex flex-wrap gap-2">
                          <span>Precio deseado: <strong className="text-amber-400">$ {Number(c.expectedPrice).toLocaleString('es-CO')} COP</strong></span>
                          <span>| Área: <strong>{c.areaM2} m²</strong></span>
                          <span>| Estado Técnico: <strong className="text-slate-200">{c.engineeringStatus}</strong></span>
                        </div>
                      </div>

                      {/* Actions for consignment */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                          onClick={() => handleApproveConsignment(c)}
                          className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black flex items-center gap-1.5 transition-all shadow-md shadow-amber-500/20"
                          title="Aprobar y editar para publicar en catálogo"
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          Aprobar y Publicar
                        </button>

                        <a
                          href={`https://wa.me/${c.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hola ${c.ownerName}, te contactamos de HABITALL Inmobiliaria respecto a tu solicitud de consignación ${c.consign_code || ''} para tu ${c.propertyType} en ${c.city}.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40"
                          title="Contactar al propietario por WhatsApp"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>

                        <button
                          onClick={async () => {
                            if (window.confirm('¿Eliminar esta solicitud de consignación?')) {
                              await deleteConsignment(c.id);
                              loadAllCloudData();
                            }
                          }}
                          className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: QUOTES & LEADS */}
          {activeTab === 'quotes' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">Prospectos y Cotizaciones de Obra</h3>
                  <p className="text-xs text-slate-400">Solicitudes de la Calculadora de Costos</p>
                </div>
                <button
                  onClick={loadAllCloudData}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
                  Actualizar
                </button>
              </div>

              {quotes.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-sm">
                  <FileText className="w-10 h-10 mx-auto mb-2 opacity-40 text-amber-500" />
                  No hay cotizaciones registradas aún.
                </div>
              ) : (
                <div className="space-y-3">
                  {quotes.map(q => (
                    <div 
                      key={q.id}
                      className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-amber-400 border border-slate-700">
                            {q.quote_code}
                          </span>
                          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {q.created_at ? new Date(q.created_at).toLocaleDateString('es-CO') : 'Reciente'}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-white">{q.fullName}</h4>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-300">
                          <span className="flex items-center gap-1 text-emerald-400">
                            <Phone className="w-3 h-3" /> {q.phone}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {q.city} - {q.sector || 'Llanos'}
                          </span>
                        </div>
                        <div className="text-xs text-amber-300/90 pt-1">
                          Servicio: <strong>{q.serviceType}</strong> ({q.areaM2} m²) | Est: <strong>$ {Number(q.estimatedTotalCop).toLocaleString('es-CO')} COP</strong>
                        </div>
                      </div>

                      <a
                        href={`https://wa.me/${q.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hola ${q.fullName}, te contactamos de HABITALL Ingeniería Llanos respecto a tu cotización ${q.quote_code}.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center gap-2 transition-all flex-shrink-0"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Chatear por WhatsApp
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
