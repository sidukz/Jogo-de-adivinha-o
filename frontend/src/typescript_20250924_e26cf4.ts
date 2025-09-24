import React, { useState, useEffect } from 'react'
import { gameService } from '../services/gameService'
import '../styles/Game.css'

interface GuessResult {
  isCorrect: boolean
  message: string
  attempts: number
}

const Game: React.FC = () => {
  const [gameId, setGameId] = useState<string>('')
  const [guess, setGuess] = useState<string>('')
  const [result, setResult] = useState<GuessResult | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  useEffect(() => {
    startNewGame()
  }, [])

  const startNewGame = async () => {
    setIsLoading(true)
    try {
      const newGame = await gameService.startNewGame()
      setGameId(newGame.gameId)
      setResult(null)
      setGuess('')
    } catch (error) {
      alert('Erro ao iniciar novo jogo')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const number = parseInt(guess)
    if (isNaN(number) || number < 1 || number > 100) {
      alert('Por favor, digite um número entre 1 e 100')
      return
    }

    setIsLoading(true)
    try {
      const guessResult = await gameService.makeGuess(gameId, number)
      setResult(guessResult)

      if (guessResult.isCorrect) {
        setTimeout(() => {
          if (window.confirm(`${guessResult.message} Deseja jogar novamente?`)) {
            startNewGame()
          }
        }, 500)
      }
    } catch (error: any) {
      alert(error.response?.data?.error || 'Erro ao processar palpite')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="game-container">
      <div className="game-info">
        <p>Tente adivinhar o número entre 1 e 100</p>
        {result && !result.isCorrect && (
          <div className="hint">{result.message}</div>
        )}
        {result && (
          <div className="attempts">Tentativas: {result.attempts}</div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="guess-form">
        <input
          type="number"
          min="1"
          max="100"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          placeholder="Digite seu palpite"
          disabled={isLoading}
          required
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Processando...' : 'Enviar'}
        </button>
      </form>

      <button onClick={startNewGame} disabled={isLoading} className="new-game-btn">
        Novo Jogo
      </button>
    </div>
  )
}

export default Game