import React, { useState } from 'react';
import { generateBaseballContent } from '../services/gemini';
import { TeamData } from '../types';

// Static Data to ensure reliability for the 30 teams requirements
const MLB_TEAMS: TeamData[] = [
  { name: "Arizona Diamondbacks", stadium: "Chase Field", capacity: 48519, state: "Arizona" },
  { name: "Atlanta Braves", stadium: "Truist Park", capacity: 41084, state: "Georgia" },
  { name: "Baltimore Orioles", stadium: "Oriole Park at Camden Yards", capacity: 45971, state: "Maryland" },
  { name: "Boston Red Sox", stadium: "Fenway Park", capacity: 37731, state: "Massachusetts" },
  { name: "Chicago Cubs", stadium: "Wrigley Field", capacity: 41649, state: "Illinois" },
  { name: "Chicago White Sox", stadium: "Guaranteed Rate Field", capacity: 40615, state: "Illinois" },
  { name: "Cincinnati Reds", stadium: "Great American Ball Park", capacity: 42319, state: "Ohio" },
  { name: "Cleveland Guardians", stadium: "Progressive Field", capacity: 34830, state: "Ohio" },
  { name: "Colorado Rockies", stadium: "Coors Field", capacity: 50144, state: "Colorado" },
  { name: "Detroit Tigers", stadium: "Comerica Park", capacity: 41083, state: "Michigan" },
  { name: "Houston Astros", stadium: "Minute Maid Park", capacity: 41168, state: "Texas" },
  { name: "Kansas City Royals", stadium: "Kauffman Stadium", capacity: 37903, state: "Missouri" },
  { name: "Los Angeles Angels", stadium: "Angel Stadium", capacity: 45517, state: "California" },
  { name: "Los Angeles Dodgers", stadium: "Dodger Stadium", capacity: 56000, state: "California" },
  { name: "Miami Marlins", stadium: "LoanDepot Park", capacity: 36742, state: "Florida" },
  { name: "Milwaukee Brewers", stadium: "American Family Field", capacity: 41900, state: "Wisconsin" },
  { name: "Minnesota Twins", stadium: "Target Field", capacity: 38544, state: "Minnesota" },
  { name: "New York Mets", stadium: "Citi Field", capacity: 41922, state: "New York" },
  { name: "New York Yankees", stadium: "Yankee Stadium", capacity: 46537, state: "New York" },
  { name: "Oakland Athletics", stadium: "Oakland Coliseum", capacity: 46847, state: "California" },
  { name: "Philadelphia Phillies", stadium: "Citizens Bank Park", capacity: 42792, state: "Pennsylvania" },
  { name: "Pittsburgh Pirates", stadium: "PNC Park", capacity: 38747, state: "Pennsylvania" },
  { name: "San Diego Padres", stadium: "Petco Park", capacity: 40209, state: "California" },
  { name: "San Francisco Giants", stadium: "Oracle Park", capacity: 41915, state: "California" },
  { name: "Seattle Mariners", stadium: "T-Mobile Park", capacity: 47929, state: "Washington" },
  { name: "St. Louis Cardinals", stadium: "Busch Stadium", capacity: 45494, state: "Missouri" },
  { name: "Tampa Bay Rays", stadium: "Tropicana Field", capacity: 25000, state: "Florida" },
  { name: "Texas Rangers", stadium: "Globe Life Field", capacity: 40300, state: "Texas" },
  { name: "Toronto Blue Jays", stadium: "Rogers Centre", capacity: 41500, state: "Ontario (Canada)" },
  { name: "Washington Nationals", stadium: "Nationals Park", capacity: 41339, state: "Washington, D.C." }
];

export const StadiumsView: React.FC = () => {
  const [mapInfo, setMapInfo] = useState<{ text: string; links: any[] } | null>(null);
  const [loadingMap, setLoadingMap] = useState(false);

  const handleFindLocations = async () => {
    setLoadingMap(true);
    const result = await generateBaseballContent(
      "Lista la ubicación geográfica precisa de los estadios más importantes de la MLB y genera enlaces de Google Maps para ellos.", 
      true
    );
    setMapInfo({ text: result.text, links: result.groundingChunks });
    setLoadingMap(false);
  };

  return (
    <div className="container mx-auto px-4 py-10">
      
      {/* Introduction */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-[#0C2340] sans-font uppercase mb-4">Catedrales del Béisbol</h2>
        <p className="text-lg text-gray-600">Guía completa de los 30 estadios de las Grandes Ligas.</p>
      </div>

      {/* Map Grounding Section */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100 mb-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-4">
           <h3 className="text-2xl font-bold text-[#E4002B] sans-font">Ubicación Geográfica (IA)</h3>
           <button 
             onClick={handleFindLocations}
             disabled={loadingMap}
             className="mt-2 md:mt-0 px-6 py-2 bg-[#0C2340] text-white rounded hover:bg-blue-900 transition disabled:opacity-50"
           >
             {loadingMap ? "Buscando satélites..." : "Consultar Mapa Global"}
           </button>
        </div>
        
        {mapInfo && (
          <div className="animate-fade-in">
            <p className="text-gray-700 whitespace-pre-line mb-4">{mapInfo.text}</p>
            {mapInfo.links.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {mapInfo.links.map((link, i) => (
                  link.maps ? (
                    <a key={i} href={link.maps.uri} target="_blank" rel="noreferrer" className="flex items-center p-3 bg-blue-50 rounded hover:bg-blue-100 transition text-[#0C2340] font-bold">
                      <span className="mr-2">🗺️</span> {link.maps.title}
                    </a>
                  ) : null
                ))}
              </div>
            )}
          </div>
        )}
        {!mapInfo && !loadingMap && (
           <div className="bg-gray-50 p-8 text-center text-gray-400 italic rounded border-dashed border-2 border-gray-300">
             Pulsa el botón para obtener ubicaciones en tiempo real vía Google Maps.
           </div>
        )}
      </div>

      {/* Static Data Table */}
      <div className="overflow-x-auto shadow-xl rounded-lg border border-gray-200">
        <table className="min-w-full bg-white">
          <thead className="bg-[#0C2340] text-white">
            <tr>
              <th className="py-4 px-6 text-left text-xs font-medium uppercase tracking-wider">Equipo</th>
              <th className="py-4 px-6 text-left text-xs font-medium uppercase tracking-wider">Estadio</th>
              <th className="py-4 px-6 text-left text-xs font-medium uppercase tracking-wider">Estado/Ubicación</th>
              <th className="py-4 px-6 text-right text-xs font-medium uppercase tracking-wider">Aforo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {MLB_TEAMS.map((team, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F9F7F2] hover:bg-blue-50 transition'}>
                <td className="py-4 px-6 text-sm font-bold text-gray-900">{team.name}</td>
                <td className="py-4 px-6 text-sm text-gray-700">{team.stadium}</td>
                <td className="py-4 px-6 text-sm text-gray-700">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {team.state}
                  </span>
                </td>
                <td className="py-4 px-6 text-sm text-right font-mono text-gray-600">
                  {team.capacity.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};