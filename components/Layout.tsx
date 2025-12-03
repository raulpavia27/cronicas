import React, { useState } from 'react';
import { ViewState } from '../types';

interface LayoutProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ currentView, onNavigate, children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: ViewState.HOME, label: 'Inicio' },
    { id: ViewState.RANDY, label: 'Randy Arozarena' },
    { id: ViewState.YANKEES, label: 'NY Yankees' },
    { id: ViewState.STADIUMS, label: 'Estadios MLB' },
    { id: ViewState.LOGOS, label: 'Logos Retro' },
  ];

  return (
    <div className="min-h-screen flex flex-col text-slate-800">
      {/* Header */}
      <header className="bg-[#0C2340] text-white shadow-lg sticky top-0 z-50 border-b-4 border-[#C4CED4]">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div 
            className="flex items-center space-x-3 cursor-pointer" 
            onClick={() => onNavigate(ViewState.HOME)}
          >
            {/* Logo Placeholder - simulating the user's uploaded logo */}
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border-2 border-[#E4002B] overflow-hidden">
               <span className="text-[#0C2340] font-bold text-2xl">CD</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-wider uppercase sans-font text-[#E4002B] drop-shadow-md">
              Crónicas del Diamante
            </h1>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm uppercase font-bold tracking-wide transition-colors duration-200 hover:text-[#E4002B] ${
                  currentView === item.id ? 'text-[#E4002B] border-b-2 border-[#E4002B]' : 'text-gray-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <nav className="md:hidden bg-[#0C2340] border-t border-gray-700">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 text-sm uppercase font-bold ${
                  currentView === item.id ? 'text-[#E4002B] bg-[#08182b]' : 'text-gray-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#1C2833] text-gray-400 py-8 border-t-4 border-[#B09259]">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-4">
             <h2 className="text-white text-xl font-bold uppercase sans-font mb-2">Crónicas del Diamante</h2>
             <p className="italic text-sm">La historia viva del béisbol en tus manos.</p>
          </div>
          <div className="bg-[#0C2340] p-4 rounded-lg inline-block shadow-inner border border-gray-700">
             <h3 className="text-[#B09259] font-bold uppercase mb-2 text-sm">Contáctanos</h3>
             <a href="mailto:expertosdeldiamante@gmail.com" className="text-white hover:text-[#E4002B] transition-colors font-mono">
               expertosdeldiamante@gmail.com
             </a>
          </div>
          <p className="mt-8 text-xs text-gray-600">
            &copy; {new Date().getFullYear()} Crónicas del Diamante. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};