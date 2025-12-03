import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { HomeView, RandyView, YankeesView, LogosView } from './components/Sections';
import { StadiumsView } from './components/Stadiums';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);

  const renderView = () => {
    switch (currentView) {
      case ViewState.HOME:
        return <HomeView onExplore={() => setCurrentView(ViewState.YANKEES)} />;
      case ViewState.RANDY:
        return <RandyView />;
      case ViewState.YANKEES:
        return <YankeesView />;
      case ViewState.STADIUMS:
        return <StadiumsView />;
      case ViewState.LOGOS:
        return <LogosView />;
      default:
        return <HomeView onExplore={() => setCurrentView(ViewState.YANKEES)} />;
    }
  };

  return (
    <Layout currentView={currentView} onNavigate={setCurrentView}>
      {renderView()}
    </Layout>
  );
};

export default App;