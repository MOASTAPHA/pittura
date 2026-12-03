import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HeritageMap from '@/components/HeritageMap';
import SkyboxModal from '@/components/SkyboxModal';
import { useLanguage } from '@/contexts/LanguageContext';
import { MapPin, X, Play, Info, Clock, Landmark, Building2, CalendarDays, Ticket } from 'lucide-react';
import { curatedLocations, hasTour, type LocationCategory } from '@/data/tourLocations';
import PhotoCredit, { handleImageError } from '@/components/PhotoCredit';

type Filter = 'all' | LocationCategory;

const FILTERS: { id: Filter; label: { ar: string; en: string } }[] = [
  { id: 'all', label: { ar: 'الكل', en: 'All' } },
  { id: 'site', label: { ar: 'مواقع', en: 'Sites' } },
  { id: 'museum', label: { ar: 'متاحف', en: 'Museums' } },
];

const Explore = () => {
  const { isRTL } = useLanguage();
  const [searchParams] = useSearchParams();
  // Deep link support: /explore?site=<id> opens that location directly.
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(() => {
    const id = searchParams.get('site');
    return id && curatedLocations.some((l) => l.id === id) ? id : null;
  });
  const [skyboxOpen, setSkyboxOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>('all');

  const visibleLocations = useMemo(
    () => (filter === 'all' ? curatedLocations : curatedLocations.filter((l) => l.category === filter)),
    [filter]
  );

  const mapSites = useMemo(
    () =>
      visibleLocations.map((loc) => ({
        id: loc.id,
        name: isRTL ? loc.title.ar : loc.title.en,
        region: isRTL ? loc.region.ar : loc.region.en,
        coords: loc.coords,
      })),
    [visibleLocations, isRTL]
  );

  const selectedLocation = useMemo(
    () => curatedLocations.find(loc => loc.id === selectedLocationId) || null,
    [selectedLocationId]
  );

  const sideEdge = isRTL ? 'right-0' : 'left-0';
  const sideBorder = isRTL ? 'border-l' : 'border-r';
  const panelEdge = isRTL ? 'md:right-[400px]' : 'md:left-[400px]';
  const panelBorder = isRTL ? 'border-l' : 'border-r';
  const slideIn = isRTL ? 'slide-in-from-right' : 'slide-in-from-left';
  const selectedHasTour = selectedLocation ? hasTour(selectedLocation) : false;

  const handleOpenSkybox = () => {
    if (selectedLocation && hasTour(selectedLocation)) {
      setSkyboxOpen(true);
    }
  };

  return (
    <div className="bg-[#f4f1ea] min-h-screen flex flex-col" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navigation />

      <main className="relative flex-1 w-full overflow-hidden font-sans">
        {/* Real interactive map */}
        <div className="absolute inset-0 z-0">
          <HeritageMap
            sites={mapSites}
            selectedId={selectedLocationId}
            onSelect={setSelectedLocationId}
            isRTL={isRTL}
          />
        </div>

        {/* Glassmorphism sidebar - Locations List */}
        <aside
          className={`absolute top-0 ${sideEdge} h-full w-full md:w-[400px] bg-white/80 backdrop-blur-xl ${sideBorder} border-white/50 shadow-2xl z-10 flex flex-col`}
        >
          <header className="p-8 border-b border-[#d4cfc5]/60 bg-gradient-to-b from-white to-transparent">
            <h1 className="text-3xl font-extrabold text-[#3D2E1A] mb-2 tracking-tight font-playfair">
              {isRTL ? 'استكشف' : 'Explore'}
            </h1>
            <p className="text-sm text-[#5c5446] font-medium">
              {isRTL
                ? `${curatedLocations.length} وجهة بين مواقع أثرية ومتاحف في مكان واحد، مع جولات 360° لمواقع مختارة.`
                : `${curatedLocations.length} heritage sites and museums in one place, with 360° tours for selected locations.`}
            </p>
            <div className="flex gap-2 mt-5" role="tablist" aria-label={isRTL ? 'تصفية حسب الفئة' : 'Filter by category'}>
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                    filter === f.id
                      ? 'bg-[#3D2E1A] text-white border-[#3D2E1A]'
                      : 'bg-white text-[#3D2E1A] border-[#E8E3D9] hover:border-[#B8945F]'
                  }`}
                >
                  {isRTL ? f.label.ar : f.label.en}
                </button>
              ))}
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar pb-24">
            {visibleLocations.map((site) => (
              <article
                key={site.id}
                onClick={() => setSelectedLocationId(site.id)}
                className={`bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border group ${
                  selectedLocationId === site.id
                    ? 'border-[#B8945F] ring-1 ring-[#B8945F]/40 shadow-md'
                    : 'border-[#E8E3D9] hover:border-[#B8945F]/50'
                }`}
              >
                <div className="flex gap-4 items-center">
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 relative">
                    <img 
                      src={site.thumbnailUrl} 
                      alt={isRTL ? site.title.ar : site.title.en}
                      loading="lazy"
                      decoding="async"
                      onError={handleImageError}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {site.featured && (
                      <div className="absolute top-0 left-0 bg-[#E8C97A] text-[10px] font-bold px-1.5 py-0.5 rounded-br-lg text-[#3D2E1A]">
                        ★
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-[#3D2E1A] text-sm group-hover:text-[#B8945F] transition-colors leading-tight">
                        {isRTL ? site.title.ar : site.title.en}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className="text-xs font-semibold text-[#B8945F]">
                        {isRTL ? site.region.ar : site.region.en}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F4F1EA] text-[#5C4A2E]">
                        {site.category === 'museum' ? <Building2 className="w-3 h-3" /> : <Landmark className="w-3 h-3" />}
                        {site.category === 'museum' ? (isRTL ? 'متحف' : 'Museum') : (isRTL ? 'موقع' : 'Site')}
                      </span>
                      {hasTour(site) && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E8C97A]/30 text-[#3D2E1A]">360°</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-[#8B8B8B] text-[10px]">
                      <Info className="w-3 h-3" />
                      <span className="truncate max-w-[150px]">
                        {isRTL ? site.description.ar : site.description.en}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </aside>

        {/* Slide-over details panel */}
        {selectedLocation && (
          <div
            className={`absolute top-0 ${sideEdge} ${panelEdge} w-full md:w-[450px] h-full bg-white shadow-2xl z-20 flex flex-col ${panelBorder} border-[#E8E3D9] animate-in ${slideIn} duration-500`}
          >
            <div className="relative h-[40%] min-h-[300px]">
              <img
                src={selectedLocation.thumbnailUrl}
                alt={isRTL ? selectedLocation.title.ar : selectedLocation.title.en}
                onError={handleImageError}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <PhotoCredit
                credit={selectedLocation.photoCredit}
                isRTL={isRTL}
                className={`absolute bottom-2 ${isRTL ? 'right-8' : 'left-8'} max-w-[85%]`}
              />
              
              <button
                onClick={() => setSelectedLocationId(null)}
                className={`absolute top-6 ${isRTL ? 'left-6' : 'right-6'} bg-black/20 backdrop-blur-md border border-white/20 p-2 rounded-full hover:bg-black/40 transition-colors text-white z-10`}
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className={`absolute bottom-6 ${isRTL ? 'right-8' : 'left-8'} text-white`}>
                <div className="bg-[#B8945F]/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold inline-block mb-3 border border-[#E8C97A]/30">
                  {isRTL ? selectedLocation.region.ar : selectedLocation.region.en}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold font-playfair drop-shadow-lg leading-tight">
                  {isRTL ? selectedLocation.title.ar : selectedLocation.title.en}
                </h2>
              </div>
            </div>

            <div className="p-8 flex-1 flex flex-col bg-[#FBF7EF] overflow-y-auto">
              <dl className="grid grid-cols-1 gap-3 mb-6 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#B8945F] shrink-0" />
                  <dt className="sr-only">{isRTL ? 'المنطقة' : 'Region'}</dt>
                  <dd className="text-[#5C4A2E] font-medium">{isRTL ? selectedLocation.region.ar : selectedLocation.region.en}</dd>
                </div>
                {selectedLocation.established && (
                  <div className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-[#B8945F] shrink-0" />
                    <dt className="text-[#8B8B8B]">{isRTL ? 'التأسيس:' : 'Established:'}</dt>
                    <dd className="text-[#5C4A2E] font-medium">{isRTL ? selectedLocation.established.ar : selectedLocation.established.en}</dd>
                  </div>
                )}
                {selectedLocation.visitInfo && (
                  <div className="flex items-start gap-2">
                    <Ticket className="w-4 h-4 text-[#B8945F] shrink-0 mt-0.5" />
                    <dt className="sr-only">{isRTL ? 'معلومات الزيارة' : 'Visit info'}</dt>
                    <dd className="text-[#5C4A2E] font-medium">{isRTL ? selectedLocation.visitInfo.ar : selectedLocation.visitInfo.en}</dd>
                  </div>
                )}
              </dl>

              <div className="prose prose-sm prose-amber">
                <p className="text-[#3D2E1A] text-base leading-relaxed mb-8">
                  {isRTL ? selectedLocation.description.ar : selectedLocation.description.en}
                </p>
              </div>

              <div className="mt-auto pt-6 space-y-4">
                {selectedHasTour ? (
                  <button
                    onClick={handleOpenSkybox}
                    className="w-full bg-gradient-to-r from-[#B8945F] to-[#E8C97A] text-[#2D2118] py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#B8945F]/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    <span>{isRTL ? 'ابدأ جولة 360°' : 'Start 360° Tour'}</span>
                  </button>
                ) : (
                  <div className="w-full border border-dashed border-[#B8945F]/60 text-[#5C4A2E] py-4 rounded-xl font-bold flex items-center justify-center gap-3 bg-white/60">
                    <Clock className="w-5 h-5 text-[#B8945F]" />
                    <span>{isRTL ? 'جولة 360° قريباً' : '360° tour coming soon'}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Skybox Modal */}
      {selectedLocation && hasTour(selectedLocation) && (
        <SkyboxModal
          isOpen={skyboxOpen}
          onClose={() => setSkyboxOpen(false)}
          skyboxUrl={selectedLocation.skyboxUrl}
          locationTitle={isRTL ? selectedLocation.title.ar : selectedLocation.title.en}
          source={selectedLocation.tourSource}
        />
      )}
      
      {/* Custom scrollbar styles for this page */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #E8E3D9;
          border-radius: 20px;
        }
      `}} />
    </div>
  );
};

export default Explore;
