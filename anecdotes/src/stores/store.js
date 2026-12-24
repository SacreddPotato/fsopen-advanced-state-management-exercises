import { create } from "zustand";
import anecdoteService from '../services/anecdotes'

const useAnecdotesStore = create((set, get) => ({
  anecdotes: [],
  notification: null,
  actions: {
    addAnecdote: async (anecdote) => {
      const newAnecdote = await anecdoteService.create(anecdote)

      set(state => ({ anecdotes: state.anecdotes.concat(newAnecdote) }))
      set(() => ({ notification: `You added ${newAnecdote.content}`}))
      setTimeout(() => {
        set(() => ({ notification: null }))
      }, 5000)
    },
    setFilter: (value) => set(() => ({ filter: value })),
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()

      set(() => ({ anecdotes: anecdotes}))
    },
    vote: async (id) => {
      const anecdote = get().anecdotes.find(a => a.id == id)
      const updatedAnecdote = await anecdoteService.vote(id, { ...anecdote, votes: anecdote.votes + 1 })

      set(state => ({ anecdotes: state.anecdotes.map(a => a.id !== id ? a : updatedAnecdote) }))
      set(() => ({ notification: `you voted '${updatedAnecdote.content}'`}))
      setTimeout(() => {
        set(() => ({ notification: null }))
      }, 5000)
    },
    deleteAnecdote: async (id) => {
      await anecdoteService.deleteAnecdote(id)
      set(state => ({ anecdotes: state.anecdotes.filter(a => a.id !== id) }))

      set(() => ({ notification: 'You deleted an anecdote' }))
      setTimeout(() => {
        set(() => ({ notification: null }))
      }, 5000)
    }
  },
  filter: '',
}));

export const useAnecdotes = () => {
  const anecdotes = useAnecdotesStore(state => state.anecdotes)
  const filter = useAnecdotesStore(state => state.filter)

  return anecdotes.filter(n => n.content.includes(filter)).toSorted((a, b) => b.votes - a.votes)
}
export const useNotification = () => useAnecdotesStore(state => state.notification)
export const useFilter = () => useAnecdotesStore(state => state.filter)
export const useAnecdoteActions = () => useAnecdotesStore(state => state.actions)

export default useAnecdotesStore