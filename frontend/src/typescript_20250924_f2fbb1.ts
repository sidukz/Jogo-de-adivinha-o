import React, { useState, useEffect } from 'react'
import { gameService } from '../services/gameService'
import '../styles/Leaderboard.css'

interface LeaderboardEntry {
  id: string
  playerName: string
  attempts: number
  duration: string
  gameDate: string
}

const Leaderboard: React.FC = () => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadLeaderboard()
  }, [])

  const loadLeaderboard = async () => {
    try {
      const data = await gameService.getLeaderboard()
      const formattedData = data.map(entry => ({
        ...entry,
        duration: `${Math.round(entry.duration / 1000)} segundos`,
        gameDate: new Date(entry.gameDate).toLocaleDateString('pt-BR')
      }))
      setLeaderboard(formattedData)
    } catch (error) {
      alert('Erro ao carregar ranking')
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) return <div className="loading">Carregando ranking...</div>

  return (
    <div className="leaderboard-container">
      <h2>🏆 Ranking dos Melhores Jogadores</h2>
      
      {leaderboard.length === 0 ? (
        <p>Nenhum recorde ainda. Seja o primeiro!</p>
      ) : (
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Posição</th>
              <th>Jogador</th>
              <th>Tentativas</th>
              <th>Tempo</th>
              <th>Data</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((entry, index) => (
              <tr key={entry.id}>
                <td>#{index + 1}</td>
                <td>{entry.playerName}</td>
                <td>{entry.attempts}</td>
                <td>{entry.duration}</td>
                <td>{entry.gameDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      
      <button onClick={loadLeaderboard} className="refresh-btn">
        Atualizar Ranking
      </button>
    </div>
  )
}

export default Leaderboard