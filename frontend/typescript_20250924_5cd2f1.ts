import React, { useState } from 'react'
import Game from './components/Game'
import Leaderboard from './components/Leaderboard'
import './styles/App.css'

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'game' | 'leaderboard'>('game')

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎯 Jogo de Adivinhação</h1>
        <nav>
          <button 
            onClick={() => setCurrentView('game')}
            className={currentView === 'game' ? 'active' : ''}
          >
            Jogar
          </button>
          <button 
            onClick={() => setCurrentView('leaderboard')}
            className={currentView === 'leaderboard' ? 'active' : ''}
          >
            Ranking
          </button>
        </nav>
      </header>
      
      <main>
        {currentView === 'game' ? <Game /> : <Leaderboard />}
      </main>
    </div>
  )
}

export default App