import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Metaballs from './components/Metaballs';
import IslandBackground from './components/IslandBackground';
import Landing from './pages/Landing';
import Shopping from './pages/Shopping';
import Mission from './pages/Mission';
import { useSound } from './hooks/useSound';

function App() {
  const [page, setPage] = useState('landing');
  const { playClick } = useSound();

  const renderPage = () => {
    switch (page) {
      case 'landing':
        return <Landing setPage={setPage} playClick={playClick} />;
      case 'shopping':
        return <Shopping />;
      case 'mission':
        return <Mission />;
      default:
        return <Landing setPage={setPage} playClick={playClick} />;
    }
  };

  return (
    <div className="app">
      <IslandBackground />
      <Metaballs />
      <Navbar activePage={page} setPage={setPage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
