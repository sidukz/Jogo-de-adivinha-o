import axios from 'axios'

const API_BASE_URL = 'https://localhost:7000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const gameService = {
  startNewGame: async () => {
    const response = await api.post('/game/start')
    return response.data
  },

  makeGuess: async (gameId: string, number: number) => {
    const response = await api.post(`/game/${gameId}/guess`, { number })
    return response.data
  },

  getLeaderboard: async () => {
    const response = await api.get('/game/leaderboard')
    return response.data
  },
}