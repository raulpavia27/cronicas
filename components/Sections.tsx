import React, { useEffect, useState } from 'react';
import { generateBaseballContent } from '../services/gemini';
import { GroundingChunk } from '../types';

// --- Shared Helper for Gemini Text ---
interface AIPanelProps {
  prompt: string;
  title: string;
  className?: string;
  imgSrc?: string;
  useMaps?: boolean;
}

const AIPanel: React.FC<AIPanelProps> = ({ prompt, title, className = "", imgSrc, useMaps = false }) => {
  const [content, setContent] = useState<string>('Cargando información del dugout...');
  const [chunks, setChunks] = useState<GroundingChunk[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    generateBaseballContent(prompt, useMaps).then((res) => {
      if (isMounted) {
        setContent(res.text);
        setChunks(res.groundingChunks);
        setLoading(false);
      }
    });
    return () => { isMounted = false; };
  }, [prompt, useMaps]);

  return (
    <div className={`bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200 ${className}`}>
      <div className="bg-[#0C2340] px-6 py-4 border-b-4 border-[#E4002B] flex justify-between items-center">
        <h3 className="text-xl text-white font-bold uppercase sans-font">{title}</h3>
        {loading && <span className="animate-pulse text-[#E4002B] text-xs font-bold uppercase">Generando...</span>}
      </div>
      <div className="p-6 md:flex gap-6">
        {imgSrc && (
          <div className="md:w-1/3 mb-4 md:mb-0 flex-shrink-0">
             <img src={imgSrc} alt={title} className="w-full h-64 object-cover rounded-lg shadow-md border-4 border-gray-100" />
          </div>
        )}
        <div className={imgSrc ? "md:w-2/3" : "w-full"}>
          <div className="prose prose-slate max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
            {content}
          </div>
          
          {/* Grounding Links (Maps/Search) */}
          {chunks.length > 0 && (
             <div className="mt-6 pt-4 border-t border-gray-200">
               <h4 className="text-sm font-bold text-gray-500 uppercase mb-2">Fuentes y Ubicaciones:</h4>
               <ul className="grid grid-cols-1 gap-2">
                 {chunks.map((chunk, idx) => {
                   if (chunk.maps) {
                     return (
                       <li key={idx} className="bg-blue-50 p-2 rounded flex items-center">
                         <span className="text-red-500 mr-2">📍</span>
                         <a href={chunk.maps.uri} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline text-sm font-bold">
                           {chunk.maps.title}
                         </a>
                       </li>
                     );
                   }
                   if (chunk.web) {
                      return (
                       <li key={idx} className="bg-gray-50 p-2 rounded flex items-center">
                         <span className="text-blue-500 mr-2">🔗</span>
                         <a href={chunk.web.uri} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline text-sm font-bold">
                           {chunk.web.title}
                         </a>
                       </li>
                     );
                   }
                   return null;
                 })}
               </ul>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- HOME VIEW ---
export const HomeView: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  return (
    <div className="relative w-full">
      {/* Hero Section */}
      <div className="relative h-[600px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Baseball field" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <div className="w-32 h-32 md:w-48 md:h-48 bg-white rounded-full flex items-center justify-center border-4 border-[#B09259] shadow-2xl mb-8">
               <span className="text-[#0C2340] font-bold text-6xl sans-font">CD</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-xl sans-font uppercase tracking-wider">
            Crónicas del <span className="text-[#B09259]">Diamante</span>
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mb-10 font-light">
            Donde la historia del béisbol cobra vida. Desde la leyenda de Babe Ruth hasta la energía de Randy Arozarena.
          </p>
          <button 
            onClick={onExplore}
            className="px-8 py-4 bg-[#E4002B] text-white font-bold text-lg uppercase tracking-widest rounded shadow-lg hover:bg-[#c40024] transform hover:scale-105 transition-all"
          >
            Entrar al Terreno
          </button>
        </div>
      </div>
    </div>
  );
};

// --- RANDY VIEW ---
export const RandyView: React.FC = () => {
  const images = [
    "https://picsum.photos/id/452/400/300",
    "https://picsum.photos/id/453/400/300",
    "https://picsum.photos/id/158/400/300",
    "https://picsum.photos/id/160/400/300"
  ];

  return (
    <div className="container mx-auto px-4 py-10 space-y-12">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-[#0C2340] uppercase sans-font border-b-4 border-[#87CEEB] inline-block pb-2">Randy Arozarena</h2>
        <p className="text-gray-500 mt-2">El Mariachi • Jardinero • TB Rays / Marineros</p>
      </div>

      <AIPanel 
        title="Biografía y Estilo de Juego"
        prompt="Escribe una biografía emocionante de Randy Arozarena, mencionando su origen cubano, su nacionalización mexicana, su apodo 'El Mariachi', su famosa pose de brazos cruzados y sus logros en playoffs de MLB y el Clásico Mundial de Béisbol."
        imgSrc="https://picsum.photos/seed/randy/800/600"
      />

      {/* Gallery */}
      <div className="bg-[#0C2340] p-8 rounded-xl shadow-2xl">
        <h3 className="text-2xl text-white font-bold uppercase mb-6 text-center border-b border-gray-600 pb-4">
          Galería de Impacto
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-lg border-2 border-white cursor-pointer">
              <img 
                src={src} 
                alt={`Randy Moment ${idx + 1}`} 
                className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                 <span className="text-white font-bold">Ver Foto</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- YANKEES VIEW ---
export const YankeesView: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-10 space-y-16">
      
      {/* Header */}
      <div className="text-center">
        <h2 className="text-5xl font-bold text-[#0C2340] uppercase sans-font tracking-tighter">New York Yankees</h2>
        <div className="w-24 h-1 bg-[#E4002B] mx-auto mt-4"></div>
      </div>

      {/* History & Championships */}
      <AIPanel 
        title="Historia de Gloria: 27 Campeonatos"
        prompt="Resume la historia de los New York Yankees, enfocándote en por qué son el equipo más ganador con 27 Series Mundiales. Menciona eras clave."
        imgSrc="https://picsum.photos/seed/yankees/800/600"
      />

      {/* Babe Ruth Section */}
      <div className="bg-[#F4EFEA] p-8 rounded-lg border border-[#B09259] shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#B09259] opacity-10 rounded-bl-full"></div>
        <h3 className="text-3xl font-bold text-[#0C2340] mb-6 sans-font flex items-center">
          <span className="text-5xl mr-3">3</span> La Leyenda: Babe Ruth
        </h3>
        <div className="md:flex gap-8 items-center">
           <div className="md:w-1/3">
             <img src="https://picsum.photos/seed/baberuth/400/500?grayscale" alt="Babe Ruth" className="w-full rounded shadow-xl sepia-[.3]" />
             <p className="text-center text-xs text-gray-500 mt-2 italic">"El Gran Bambino"</p>
           </div>
           <div className="md:w-2/3 mt-6 md:mt-0">
             <AIPanel 
                title="Biografía Corta"
                prompt="Escribe una breve biografía de Babe Ruth, 'El Gran Bambino'. Sus récords de home runs y su impacto en la construcción del Yankee Stadium."
                className="border-none shadow-none bg-transparent"
             />
           </div>
        </div>
      </div>

      {/* Stadium & Location */}
      <div className="grid md:grid-cols-2 gap-8">
        <AIPanel 
          title="Yankee Stadium"
          prompt="Describe la historia del Yankee Stadium (el viejo y el nuevo). ¿Qué lo hace especial?"
          imgSrc="https://picsum.photos/seed/stadium/600/400"
        />
        <AIPanel 
          title="Cómo llegar al Estadio"
          prompt="Proporciona instrucciones detalladas de cómo llegar al Yankee Stadium en el Bronx, Nueva York, usando transporte público (Metro) y auto."
          useMaps={true}
        />
      </div>

    </div>
  );
};

// --- LOGOS VIEW ---
export const LogosView: React.FC = () => {
  // Simulating fetching old logos
  const logos = [
    { team: "Yankees (1913)", url: "https://picsum.photos/seed/logo1/200/200" },
    { team: "Dodgers (Brooklyn)", url: "https://picsum.photos/seed/logo2/200/200" },
    { team: "Athletics (Philly)", url: "https://picsum.photos/seed/logo3/200/200" },
    { team: "Senators (WSH)", url: "https://picsum.photos/seed/logo4/200/200" },
    { team: "Browns (STL)", url: "https://picsum.photos/seed/logo5/200/200" },
    { team: "Braves (Boston)", url: "https://picsum.photos/seed/logo6/200/200" },
    { team: "Giants (NY)", url: "https://picsum.photos/seed/logo7/200/200" },
    { team: "Expos (MTL)", url: "https://picsum.photos/seed/logo8/200/200" },
  ];

  return (
    <div className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center text-[#0C2340] mb-8 sans-font uppercase">Logos Históricos</h2>
      <p className="text-center max-w-2xl mx-auto mb-12 text-gray-600">
        Un viaje visual por la identidad gráfica de las franquicias que formaron la historia de las Grandes Ligas.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {logos.map((logo, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow hover:shadow-2xl transition-all border border-gray-100 flex flex-col items-center">
             <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mb-4 overflow-hidden border-4 border-[#0C2340]">
               {/* Placeholder for actual logo images */}
               <img src={logo.url} alt={logo.team} className="w-full h-full object-cover opacity-80" />
             </div>
             <span className="font-bold text-[#0C2340] text-center">{logo.team}</span>
          </div>
        ))}
      </div>
    </div>
  );
};